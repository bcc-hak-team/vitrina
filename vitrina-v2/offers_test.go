package main

import (
	"strings"
	"testing"
)

func services_(d Decision) string {
	var s []string
	for _, o := range d.Offers {
		s = append(s, o.Service)
	}
	return strings.Join(s, ",")
}

func hasReason(d Decision, svc, part string) bool {
	for _, r := range d.Rejected {
		if r.Service == svc && strings.Contains(r.Reason, part) {
			return true
		}
	}
	return false
}

func TestProfiles(t *testing.T) {
	_, byID, err := loadClients("clients.json")
	if err != nil {
		t.Fatal(err)
	}
	want := map[string]string{
		"c1": "travel_insurance",
		"c2": "travel_insurance,travelcard",
		"c3": "travelcard",
		"c4": "", "c5": "", "c6": "", "c7": "",
	}
	for id, w := range want {
		c := byID[id]
		hidden := map[string]bool{}
		for _, s := range c.SeedHidden {
			hidden[s] = true
		}
		if got := services_(Decide(c, demoToday(), hidden, nil)); got != w {
			t.Errorf("%s: got %q want %q", id, got, w)
		}
	}
	// reasons the jury sees
	c7 := Decide(byID["c7"], demoToday(), nil, nil)
	for _, svc := range []string{"auto_insurance", "mall"} {
		if !hasReason(c7, svc, "") {
			t.Errorf("c7: no rejected reason for %s", svc)
		}
	}
	if !hasReason(Decide(byID["c5"], demoToday(), nil, nil), SvcTravelCard, "ниже порога") {
		t.Error("c5: travelcard should be below threshold")
	}
	if !hasReason(Decide(byID["c4"], demoToday(), nil, nil), SvcTravelCard, "уже есть") {
		t.Error("c4: travelcard already owned")
	}
}

func txn(id, date string, mcc, amount int) Txn {
	return Txn{ID: id, Date: date, Merchant: "M", MCC: mcc, Amount: amount}
}

func TestWindowBoundary(t *testing.T) {
	// demo date 2026-12-03: 29 days ago is in, 30 days ago is out
	c := Client{ID: "x", Txns: []Txn{txn("in", "2026-11-04", 4511, 100), txn("out", "2026-11-03", 4511, 100), txn("today", "2026-12-03", 4511, 100)}}
	ex := extract(c, demoToday())
	if len(ex.Signals) != 2 || ex.Signals[0].TxnID != "today" || ex.Signals[1].TxnID != "in" {
		t.Fatalf("signals: %+v", ex.Signals)
	}
	if len(ex.Excluded) != 1 || ex.Excluded[0].TxnID != "out" {
		t.Fatalf("excluded: %+v", ex.Excluded)
	}
}

func TestInvalidTxnsExcluded(t *testing.T) {
	c := Client{ID: "x", Txns: []Txn{
		txn("a", "2026-11-30", 4511, 100),
		txn("a", "2026-11-30", 4511, 100), // duplicate
		{ID: "b", Date: "2026-11-30", MCC: 4511, Amount: 100, Status: "declined"},
		{ID: "c", Date: "2026-11-30", MCC: 4511, Amount: 100, Status: "reversed"},
		txn("d", "30.11.2026", 4511, 100),
		txn("e", "2026-11-30", 4511, 0),
		txn("f", "2026-12-10", 4511, 100),
		{ID: "g", Date: "2026-11-30", MCC: 4511, Amount: 100, ViaBCC: true},
	}}
	ex := extract(c, demoToday())
	if len(ex.Signals) != 1 || len(ex.Excluded) != 7 {
		t.Fatalf("signals %d excluded %+v", len(ex.Signals), ex.Excluded)
	}
}

func TestNewestTicketWins(t *testing.T) {
	c := Client{ID: "x", Products: []string{"travelcard"}, Txns: []Txn{txn("old", "2026-11-10", 4511, 100), txn("new", "2026-11-30", 4511, 100)}}
	d := Decide(c, demoToday(), nil, nil)
	if len(d.Offers) != 1 || d.Offers[0].ID != "travel_insurance-new" {
		t.Fatalf("%+v", d.Offers)
	}
}

func TestPriorityAndLimit(t *testing.T) {
	c := Client{ID: "x", Txns: []Txn{txn("a", "2026-11-30", 4511, 100000)}}
	d := Decide(c, demoToday(), nil, nil)
	if services_(d) != "travel_insurance,travelcard" {
		t.Fatalf("order: %s", services_(d))
	}
	if len(d.Offers) > maxOnScreen {
		t.Fatal("over screen limit")
	}
}

func TestHiddenAndDone(t *testing.T) {
	c := Client{ID: "x", Txns: []Txn{txn("a", "2026-11-30", 4511, 100000)}}
	d := Decide(c, demoToday(), map[string]bool{SvcInsurance: true}, map[string]bool{SvcTravelCard: true})
	if len(d.Offers) != 0 || !hasReason(d, SvcInsurance, "скрыто") || !hasReason(d, SvcTravelCard, "черновик") {
		t.Fatalf("%+v %+v", d.Offers, d.Rejected)
	}
	// a new ticket after the draft gives a new insurance offer id
	c.Txns = append(c.Txns, txn("b", "2026-12-02", 4511, 100))
	d = Decide(c, demoToday(), nil, map[string]bool{"travel_insurance-a": true})
	if len(d.Offers) == 0 || d.Offers[0].ID != "travel_insurance-b" {
		t.Fatalf("%+v", d.Offers)
	}
}

func TestEstimate(t *testing.T) {
	e := estimate([]Signal{{Amount: 100000}, {Amount: 2500}})
	if e.Spend != 102500 || e.Total != 4100 || e.Capped {
		t.Fatalf("%+v", e)
	}
	if e := estimate([]Signal{{Amount: 2_000_000}}); e.Total != cashbackCap || !e.Capped {
		t.Fatalf("cap: %+v", e)
	}
}

func TestRenderNoInventedTerms(t *testing.T) {
	_, byID, _ := loadClients("clients.json")
	for _, lang := range []string{"ru", "kk"} {
		for _, id := range []string{"c2", "c3"} {
			for _, o := range Decide(byID[id], demoToday(), nil, nil).Offers {
				c := render(lang, o)
				if c.Title == "" || c.Text == "" || c.CTA == "" || len(c.Why) == 0 {
					t.Fatalf("%s %s: empty copy %+v", lang, id, c)
				}
				for _, bad := range []string{"выпущен", "оплачен", "КАСКО", "ОГПО", "рассрочк"} {
					if strings.Contains(c.Text, bad) {
						t.Errorf("%s: %q in %q", lang, bad, c.Text)
					}
				}
			}
		}
	}
	if money(1234567) != "1 234 567" || money(500) != "500" {
		t.Fatal(money(1234567))
	}
}
