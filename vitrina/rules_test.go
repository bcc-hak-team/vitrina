package main

import "testing"

func services(os []Offer) []string {
	var s []string
	for _, o := range os {
		s = append(s, o.Service)
	}
	return s
}

func TestOffersOnDemoClients(t *testing.T) {
	byID, _, err := loadClients("clients.json")
	if err != nil {
		t.Fatal(err)
	}
	want := map[string][]string{
		"c1": {"travel", "entertainment"},
		"c2": {"auto_insurance"},
		"c3": {"mall"},
		"c4": {"entertainment", "travel"},
		"c5": nil, // bought via BCC Travel: nothing to offer
	}
	for id, w := range want {
		got := services(Offers(byID[id]))
		if len(got) != len(w) {
			t.Fatalf("%s: got %v, want %v", id, got, w)
		}
		for i := range w {
			if got[i] != w[i] {
				t.Fatalf("%s: got %v, want %v", id, got, w)
			}
		}
	}
}

func TestMaxOffersAndInsured(t *testing.T) {
	c := Client{Txns: []Txn{
		{MCC: 4511}, {MCC: 7832}, {MCC: 5541}, {MCC: 5541}, {MCC: 5541},
	}}
	if n := len(Offers(c)); n != maxOffers {
		t.Fatalf("got %d offers, want %d", n, maxOffers)
	}
	c = Client{Txns: []Txn{{MCC: 5541}, {MCC: 5541}, {MCC: 5541}, {MCC: 6300}}}
	if n := len(Offers(c)); n != 0 {
		t.Fatalf("insured driver got %d offers", n)
	}
}

func TestTemplateFallback(t *testing.T) {
	t.Setenv("OLLAMA_MODEL", "")
	got := Text("kk", Offer{Service: "travel", City: "Анталья"})
	if got == "" || got[:len("Анталья")] != "Анталья" {
		t.Fatalf("bad text: %q", got)
	}
}
