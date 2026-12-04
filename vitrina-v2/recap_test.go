package main

import (
	"reflect"
	"testing"
)

func TestRecap(t *testing.T) {
	list, byID, err := loadClients("clients.json")
	if err != nil {
		t.Fatal(err)
	}
	today := demoToday()
	for _, c := range list {
		a, b := buildRecap(c, today), buildRecap(c, today)
		if !reflect.DeepEqual(a, b) {
			t.Fatalf("%s: recap is not deterministic", c.ID)
		}
		sum := 0
		for _, x := range a.Cats {
			sum += x.Pct
		}
		if a.Ops == 0 || sum > 100 || a.Cats[0].Amount < a.Cats[len(a.Cats)-1].Amount {
			t.Fatalf("%s: bad shares %+v", c.ID, a.Cats)
		}
		for _, h := range history(c) {
			if h.Date >= "2026-11-01" {
				t.Fatalf("%s: history %s overlaps the offer window", c.ID, h.Date)
			}
		}
	}
	cases := map[string]string{"c1": "earned", "c2": "missed", "c3": "missed", "c7": ""}
	for id, want := range cases {
		if got := buildRecap(byID[id], today); got.Hook != want || (want == "") != (got.HookAmount == 0) {
			t.Errorf("%s: hook %q %d, want %q", id, got.Hook, got.HookAmount, want)
		}
	}
	if r := buildRecap(byID["c4"], today); r.ViaBCC == 0 {
		t.Error("c4 buys trips in the app: via_bcc must count them")
	}
	if r := buildRecap(byID["c7"], today); r.Flights != 0 || len(r.Cities) != 0 {
		t.Errorf("c7 has no trips: %+v", r)
	}
}

func TestRecapCap(t *testing.T) {
	c := Client{ID: "x", Txns: []Txn{
		{ID: "a", Date: "2026-03-01", MCC: 4511, Amount: 2_000_000},
		{ID: "b", Date: "2026-03-05", MCC: 7011, Amount: 1_000_000, ViaBCC: true},
	}}
	r := buildRecap(c, demoToday())
	if r.HookAmount != cashbackCap || r.Hook != "missed" || r.ViaBCC != 1 {
		t.Fatalf("monthly cap or via-BCC exclusion broken: %+v", r)
	}
}
