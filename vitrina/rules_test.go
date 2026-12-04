package main

import (
	"context"
	"encoding/json"
	"io"
	"net/http"
	"net/http/cookiejar"
	"net/http/httptest"
	"strings"
	"testing"
	"time"
)

var demoNow = time.Date(2026, 12, 3, 0, 0, 0, 0, time.UTC)

func TestOffers(t *testing.T) {
	byID, _, err := loadClients("clients.json")
	if err != nil {
		t.Fatal(err)
	}
	for id, want := range map[string]int{"c1": 1, "c2": 0, "c3": 0, "c4": 1, "c5": 0} {
		if got := len(Offers(byID[id], demoNow)); got != want {
			t.Errorf("%s got %d want %d", id, got, want)
		}
	}
	for _, tc := range []struct {
		name, date  string
		amount, mcc int
		via         bool
		want        int
	}{
		{"boundary", "2026-11-19", 1, 4511, false, 1},
		{"stale", "2026-11-18", 1, 4511, false, 0},
		{"future", "2026-12-04", 1, 4511, false, 0},
		{"invalid date", "bad", 1, 4511, false, 0},
		{"refund", "2026-12-01", -1, 4511, false, 0},
		{"zero", "2026-12-01", 0, 4511, false, 0},
		{"internal", "2026-12-01", 1, 4511, true, 0},
		{"non airline", "2026-12-01", 1, 5411, false, 0},
		{"airline range", "2026-12-01", 1, 3000, false, 1},
	} {
		t.Run(tc.name, func(t *testing.T) {
			c := Client{Txns: []Txn{{Date: tc.date, Amount: tc.amount, MCC: tc.mcc, ViaBCC: tc.via, City: "DO NOT INFER"}}}
			got := Offers(c, demoNow)
			if len(got) != tc.want {
				t.Fatalf("%+v", got)
			}
			raw, _ := json.Marshal(got)
			if strings.Contains(string(raw), "DO NOT INFER") {
				t.Fatal("destination leaked")
			}
		})
	}
	c := Client{Txns: []Txn{{Date: "2026-11-25", MCC: 4511, Amount: 1, Merchant: "old"}, {Date: "2026-12-01", MCC: 4511, Amount: 1, Merchant: "latest"}}}
	if got := Offers(c, demoNow); len(got) != 1 || got[0].Trigger != "latest" {
		t.Fatalf("latest signal: %+v", got)
	}
}
func TestPlanValidationAndFallback(t *testing.T) {
	input := Context{Family: true, Insured: true}
	want := planFor(input)
	if strings.Join(want.Items, ",") != "children,documents,baggage,coverage" {
		t.Fatal(want)
	}
	for _, tc := range []struct {
		name, response string
		valid          bool
	}{
		{"valid", `{"items":["coverage","children","documents","baggage"]}`, true},
		{"injection", `{"items":["BUY_NOW","children","documents","baggage"]}`, false},
		{"duplicate", `{"items":["coverage","coverage","documents","baggage"]}`, false},
		{"omission", `{"items":["coverage"]}`, false},
		{"broken", `not JSON`, false},
	} {
		t.Run(tc.name, func(t *testing.T) {
			srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				body, _ := io.ReadAll(r.Body)
				for _, secret := range []string{"merchant", "amount", "country", "name", "txns"} {
					if strings.Contains(string(body), `\"`+secret+`\"`) {
						t.Errorf("unexpected field: %s", secret)
					}
				}
				writeJSON(w, map[string]string{"response": tc.response})
			}))
			defer srv.Close()
			got := makePlan(context.Background(), input, "test", srv.URL)
			if (got.Source == "ollama") != tc.valid {
				t.Fatalf("unexpected source: %+v", got)
			}
			if !tc.valid && strings.Join(got.Items, ",") != strings.Join(want.Items, ",") {
				t.Fatal("fallback changed")
			}
		})
	}
	ctx, cancel := context.WithCancel(context.Background())
	cancel()
	if p := makePlan(ctx, input, "test", "http://127.0.0.1:1"); p.Source != "rules" {
		t.Fatal(p)
	}
}
func TestDraftValidation(t *testing.T) {
	base := Draft{Country: "TR", Start: "2026-12-10", End: "2026-12-17", Travelers: 2, Consent: true}
	if !base.valid(demoNow) {
		t.Fatal("valid rejected")
	}
	mutations := []func(*Draft){func(d *Draft) { d.Country = "unknown" }, func(d *Draft) { d.Start = "2026-12-02" }, func(d *Draft) { d.Start = "2028-12-10" }, func(d *Draft) { d.End = "2026-12-09" }, func(d *Draft) { d.End = "2027-06-01" }, func(d *Draft) { d.Travelers = 0 }, func(d *Draft) { d.Travelers = 7 }, func(d *Draft) { d.Consent = false }, func(d *Draft) { d.Start = "nope" }}
	for i, mutate := range mutations {
		d := base
		mutate(&d)
		if d.valid(demoNow) {
			t.Errorf("accepted invalid draft %d: %+v", i, d)
		}
	}
}
func TestJourneyAPI(t *testing.T) {
	byID, list, err := loadClients("clients.json")
	if err != nil {
		t.Fatal(err)
	}
	a := &app{clients: byID, list: list, now: demoNow, sessions: map[string]*session{}}
	srv := httptest.NewServer(a.routes())
	defer srv.Close()
	jar, _ := cookiejar.New(nil)
	client := &http.Client{Jar: jar}
	request := func(c *http.Client, method, path, body string, status int) map[string]json.RawMessage {
		t.Helper()
		req, _ := http.NewRequest(method, srv.URL+path, strings.NewReader(body))
		if method == "POST" {
			req.Header.Set("Content-Type", "application/json")
		}
		res, err := c.Do(req)
		if err != nil {
			t.Fatal(err)
		}
		defer res.Body.Close()
		raw, _ := io.ReadAll(res.Body)
		if res.StatusCode != status {
			t.Fatalf("%s %s: %d %s", method, path, res.StatusCode, raw)
		}
		result := map[string]json.RawMessage{}
		if status == 200 {
			if err := json.Unmarshal(raw, &result); err != nil {
				t.Fatal(err)
			}
		}
		return result
	}
	draft := `{"country":"TR","start":"2026-12-10","end":"2026-12-17","travelers":2,"consent":true}`
	request(client, "GET", "/clients/missing/offers", "", 404)
	request(client, "POST", "/clients/c1/prepare", draft, 409)
	result := request(client, "GET", "/clients/c1/offers", "", 200)
	if string(result["offers"]) == "[]" {
		t.Fatal("no offer")
	}
	request(client, "POST", "/clients/c1/plan", `{"family":true}`, 200)
	request(client, "POST", "/clients/c1/prepare", draft, 200)
	request(client, "POST", "/clients/c1/prepare", draft, 200)
	request(client, "POST", "/clients/c1/prepare", strings.Replace(draft, `"travelers":2`, `"travelers":3`, 1), 409)
	result = request(client, "GET", "/clients/c1/offers", "", 200)
	if string(result["offers"]) != "[]" {
		t.Fatal("completed offer still shown")
	}
	// Another browser must not inherit this browser's completed journey.
	isolated := request(http.DefaultClient, "GET", "/clients/c1/offers", "", 200)
	if string(isolated["offers"]) == "[]" {
		t.Fatal("sessions not isolated")
	}
	request(client, "POST", "/clients/c1/reset", `{}`, 200)
	request(client, "POST", "/clients/c1/dismiss", `{}`, 200)
	result = request(client, "GET", "/clients/c1/offers", "", 200)
	if string(result["offers"]) != "[]" {
		t.Fatal("dismissal not retained")
	}
	request(client, "POST", "/clients/c1/plan", `{}`, 409)
	request(client, "POST", "/clients/c2/plan", `{}`, 409)
	request(client, "POST", "/clients/c1/reset", `{} {}`, 400)
	request(client, "POST", "/clients/c1/reset", `{"unknown":1}`, 400)
	request(client, "POST", "/clients/c1/prepare", strings.Repeat("x", 5000), 400)
	req, _ := http.NewRequest("POST", srv.URL+"/clients/c1/reset", strings.NewReader("{}"))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Origin", "https://evil.example")
	res, err := client.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	defer res.Body.Close()
	if res.StatusCode != 403 {
		t.Fatal("cross origin write accepted")
	}
}
