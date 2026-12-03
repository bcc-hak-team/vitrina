package main

import (
	"context"
	"errors"
	"strings"
	"testing"
)

func stub(out string, err error) genFunc {
	return func(context.Context, string) (string, error) { return out, err }
}

func TestParseTrip(t *testing.T) {
	ctx, today := context.Background(), demoToday()
	cases := []struct {
		name, out string
		err       error
		source    string
		trip      Trip
		dropped   string
	}{
		{"valid", `{"country":"TR","start":"2026-12-20","end":"2026-12-27","travellers":2}`, nil, "model", Trip{"TR", "2026-12-20", "2026-12-27", 2}, ""},
		{"invented product", `{"country":"TR","product":"Полис Премиум за 9990 ₸"}`, nil, "error", Trip{}, ""},
		{"broken json", `{"country":"TR"`, nil, "error", Trip{}, ""},
		{"two objects", `{"country":"TR"}{"country":"AE"}`, nil, "error", Trip{}, ""},
		{"model down", "", errors.New("connection refused"), "error", Trip{}, ""},
		{"bad fields dropped", `{"country":"XX","start":"2025-01-01","end":"2026-12-27","travellers":40}`, nil, "model", Trip{End: "2026-12-27"}, "country,start,travellers"},
		{"end before start", `{"country":"AE","start":"2026-12-20","end":"2026-12-10"}`, nil, "model", Trip{Country: "AE", Start: "2026-12-20"}, "end"},
	}
	for _, c := range cases {
		r := ParseTrip(ctx, stub(c.out, c.err), "летим", today)
		if r.Source != c.source || r.Trip != c.trip || strings.Join(r.Dropped, ",") != c.dropped {
			t.Errorf("%s: got %+v", c.name, r)
		}
	}
	if r := ParseTrip(ctx, nil, "летим", today); r.Source != "off" {
		t.Errorf("no model: %+v", r)
	}
}

func TestPromptMinimalData(t *testing.T) {
	var got string
	gen := func(_ context.Context, p string) (string, error) { got = p; return `{}`, nil }
	ParseTrip(context.Background(), gen, "карта 4400 4300 1234 5678, тел +7 701 123 45 67, летим 20.12 "+strings.Repeat("я", 500), demoToday())
	if strings.Contains(got, "1234 5678") || strings.Contains(got, "123 45 67") {
		t.Errorf("digits leaked: %s", got)
	}
	if !strings.Contains(got, "20.12") {
		t.Error("date must survive redaction")
	}
	if strings.Count(got, "я") > maxTripText {
		t.Error("text not truncated")
	}
}

func TestValidTrip(t *testing.T) {
	today := demoToday()
	ok := Trip{"TR", "2026-12-20", "2026-12-27", 2}
	if err := validTrip(ok, today); err != nil {
		t.Fatal(err)
	}
	for _, bad := range []Trip{
		{"", "2026-12-20", "2026-12-27", 2},
		{"TR", "2026-12-01", "2026-12-27", 2},
		{"TR", "2026-12-20", "2028-01-27", 2},
		{"TR", "2026-12-20", "2026-12-27", 0},
		{"TR", "2026-12-20", "2026-12-27", 10},
	} {
		if validTrip(bad, today) == nil {
			t.Errorf("accepted %+v", bad)
		}
	}
}
