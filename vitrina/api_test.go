package main

import (
	"encoding/json"
	"net/http"
	"net/http/cookiejar"
	"net/http/httptest"
	"strings"
	"sync"
	"testing"
)

func newServer(t *testing.T) *httptest.Server {
	list, byID, err := loadClients("clients.json")
	if err != nil {
		t.Fatal(err)
	}
	srv := httptest.NewServer((&app{list: list, byID: byID, store: NewStore(), model: "off", static: staticFS()}).routes())
	t.Cleanup(srv.Close)
	return srv
}

type browser struct {
	t    *testing.T
	base string
	c    *http.Client
}

func newBrowser(t *testing.T, srv *httptest.Server) *browser {
	jar, _ := cookiejar.New(nil)
	return &browser{t, srv.URL, &http.Client{Jar: jar}}
}

func (b *browser) do(method, path, body string) (int, map[string]any) {
	req, _ := http.NewRequest(method, b.base+path, strings.NewReader(body))
	resp, err := b.c.Do(req)
	if err != nil {
		b.t.Fatal(err)
	}
	defer resp.Body.Close()
	var out map[string]any
	json.NewDecoder(resp.Body).Decode(&out)
	return resp.StatusCode, out
}

func (b *browser) offerIDs(client string) []string {
	_, out := b.do("GET", "/api/clients/"+client+"/home", "")
	var ids []string
	for _, o := range out["offers"].([]any) {
		ids = append(ids, o.(map[string]any)["id"].(string))
	}
	return ids
}

const trip = `{"country":"TR","start":"2026-12-20","end":"2026-12-27","travellers":2}`

func TestAPIInsuranceFlow(t *testing.T) {
	b := newBrowser(t, newServer(t))
	ids := b.offerIDs("c1")
	if len(ids) != 1 || ids[0] != "travel_insurance-t101" {
		t.Fatalf("offers %v", ids)
	}
	p := "/api/clients/c1/offers/travel_insurance-t101/"
	if code, _ := b.do("POST", p+"open", ""); code != 200 {
		t.Fatal("open", code)
	}
	if code, _ := b.do("POST", p+"complete", `{"country":"XX"}`); code != 400 {
		t.Fatal("invalid trip accepted", code)
	}
	if code, _ := b.do("POST", p+"complete", `not json`); code != 400 {
		t.Fatal("bad json accepted", code)
	}
	code, first := b.do("POST", p+"complete", trip)
	if code != 200 || first["repeat"] != false {
		t.Fatal("complete", code, first)
	}
	_, second := b.do("POST", p+"complete", trip)
	d1, d2 := first["draft"].(map[string]any)["id"], second["draft"].(map[string]any)["id"]
	if second["repeat"] != true || d1 != d2 {
		t.Fatalf("repeat confirm made a new draft: %v %v", d1, d2)
	}
	if ids := b.offerIDs("c1"); len(ids) != 0 {
		t.Fatalf("done offer still shown: %v", ids)
	}
}

func TestAPIHideUnhideAndSessions(t *testing.T) {
	srv := newServer(t)
	a, other := newBrowser(t, srv), newBrowser(t, srv)
	if ids := a.offerIDs("c6"); len(ids) != 0 {
		t.Fatalf("seed hidden shown: %v", ids)
	}
	a.do("POST", "/api/clients/c6/unhide/travel_insurance", "")
	if ids := a.offerIDs("c6"); len(ids) != 1 {
		t.Fatalf("unhide: %v", ids)
	}
	a.do("POST", "/api/clients/c6/hide/travel_insurance", `{"reason":"has_policy"}`)
	if ids := a.offerIDs("c6"); len(ids) != 0 {
		t.Fatalf("hide: %v", ids)
	}
	// another browser keeps its own state
	other.do("POST", "/api/clients/c1/hide/travel_insurance", "")
	if ids := a.offerIDs("c1"); len(ids) != 1 {
		t.Fatalf("session leak: %v", ids)
	}
	a.do("POST", "/api/reset", "")
	if ids := a.offerIDs("c6"); len(ids) != 0 {
		t.Fatalf("reset should restore seed hide: %v", ids)
	}
}

func TestAPIErrors(t *testing.T) {
	b := newBrowser(t, newServer(t))
	cases := []struct {
		method, path, body string
		code               int
	}{
		{"GET", "/api/clients/nope/home", "", 404},
		{"POST", "/api/clients/c1/hide/mall", "", 400},
		{"POST", "/api/clients/c4/offers/travelcard/complete", "", 409},
		{"POST", "/api/clients/c1/offers/travel_insurance-t999/open", "", 409},
		{"POST", "/api/parse-trip", `{"text":""}`, 400},
		{"POST", "/api/parse-trip", `{"text":"` + strings.Repeat("a", 5000) + `"}`, 400},
	}
	for _, c := range cases {
		if code, _ := b.do(c.method, c.path, c.body); code != c.code {
			t.Errorf("%s %s: %d want %d", c.method, c.path, code, c.code)
		}
	}
	if _, out := b.do("POST", "/api/parse-trip", `{"text":"летим в Стамбул"}`); out["source"] != "off" {
		t.Errorf("no model: %v", out)
	}
}

func TestAPIConcurrentConfirm(t *testing.T) {
	b := newBrowser(t, newServer(t))
	b.offerIDs("c3") // get the cookie first
	var wg sync.WaitGroup
	ids := make([]any, 8)
	for i := range ids {
		wg.Add(1)
		go func(i int) {
			defer wg.Done()
			_, out := b.do("POST", "/api/clients/c3/offers/travelcard/complete", "")
			ids[i] = out["draft"].(map[string]any)["id"]
		}(i)
	}
	wg.Wait()
	for _, id := range ids {
		if id != ids[0] {
			t.Fatalf("double draft: %v", ids)
		}
	}
}

func TestAPIRecap(t *testing.T) {
	b := newBrowser(t, newServer(t))
	if code, out := b.do("GET", "/api/clients/c2/recap", ""); code != 200 || out["hook"] != "missed" {
		t.Fatalf("recap c2: %d %v", code, out)
	}
	if code, _ := b.do("GET", "/api/clients/nope/recap", ""); code != 404 {
		t.Fatalf("unknown client: %d", code)
	}
}
