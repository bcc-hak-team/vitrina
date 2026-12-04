package main

import (
	"hash/fnv"
	"math/rand/v2"
	"sort"
	"strconv"
	"time"
)

// YearProfile shapes the synthetic Jan–Oct history behind the year recap.
// The history never enters Decide: offers stay driven by real recent txns only.
type YearProfile struct {
	Trips    int  `json:"trips"`     // flights out of town this year
	Taxi     int  `json:"taxi"`      // taxi rides per month
	Fuel     int  `json:"fuel"`      // fuel stops per month
	TripsBCC bool `json:"trips_bcc"` // trips bought inside the BCC app
}

var tripCities = []struct{ city, country string }{
	{"Istanbul", "TR"}, {"Dubai", "AE"}, {"Астана", ""}, {"Tbilisi", "GE"}, {"Шымкент", ""}, {"Bangkok", "TH"},
}

// history is deterministic per client: same id, same year.
func history(c Client) []Txn {
	p := c.Year
	if p == nil {
		return nil
	}
	h := fnv.New64a()
	h.Write([]byte(c.ID))
	r := rand.New(rand.NewPCG(h.Sum64(), 2026))
	var out []Txn
	add := func(month, mcc int, merchant, city, country string, lo, hi int, viaBCC bool) {
		day := 1 + r.IntN(28)
		out = append(out, Txn{
			ID:       "h-" + c.ID + "-" + strconv.Itoa(len(out)+1),
			Date:     time.Date(2026, time.Month(month), day, 0, 0, 0, 0, time.UTC).Format(dateLayout),
			Merchant: merchant, MCC: mcc, Amount: (lo + r.IntN(hi-lo)) / 100 * 100,
			City: city, Country: country, ViaBCC: viaBCC,
		})
	}
	pick := func(xs ...string) string { return xs[r.IntN(len(xs))] }
	tripMonths := map[int]bool{}
	for len(tripMonths) < min(p.Trips, 10) {
		tripMonths[1+r.IntN(10)] = true
	}
	for m := 1; m <= 10; m++ {
		for range 6 + r.IntN(5) {
			add(m, 5411, pick("Magnum", "Small", "Galmart"), "Алматы", "", 5000, 30000, false)
		}
		for range 2 + r.IntN(5) {
			add(m, 5812, pick("Coffee Boom", "Del Papa", "Salam Bro"), "Алматы", "", 2500, 12000, false)
		}
		for range p.Taxi {
			add(m, 4121, "Yandex Go", "Алматы", "", 1200, 4000, false)
		}
		for range p.Fuel {
			add(m, 5541, pick("Helios", "Sinooil"), "Алматы", "", 12000, 25000, false)
		}
		add(m, 4900, "Коммунальные услуги", "Алматы", "", 18000, 35000, false)
		for range 1 + r.IntN(3) {
			add(m, 5964, pick("Wildberries", "Ozon"), "", "", 6000, 40000, false)
		}
		if r.IntN(2) == 0 {
			add(m, 7832, "Kinopark", "Алматы", "", 4000, 9000, false)
		}
		if tripMonths[m] {
			d := tripCities[r.IntN(len(tripCities))]
			add(m, 4511, pick("Air Astana", "FlyArystan", "SCAT Airlines"), "Алматы", "", 60000, 200000, p.TripsBCC)
			add(m, 7011, "Hotel "+d.city, d.city, d.country, 60000, 200000, p.TripsBCC)
			add(m, 4121, "Taxi "+d.city, d.city, d.country, 3000, 12000, false)
		}
	}
	return out
}

// category groups MCC for the recap; it is not the cashback category.
func category(mcc int) string {
	if travelKind(mcc) == "taxi" {
		return "taxi"
	}
	if travelKind(mcc) != "" {
		return "travel"
	}
	switch mcc {
	case 5411, 5412, 5499:
		return "groceries"
	case 5812, 5813, 5814:
		return "cafe"
	case 5541, 5542:
		return "fuel"
	case 4900:
		return "utilities"
	case 7832:
		return "fun"
	}
	if otherKind(mcc) == "marketplace" {
		return "shopping"
	}
	return "other"
}

type CatShare struct {
	Key    string `json:"key"`
	Amount int    `json:"amount"`
	Pct    int    `json:"pct"`
}

type Recap struct {
	Year     int        `json:"year"`
	Ops      int        `json:"ops"`
	Spend    int        `json:"spend"`
	Cats     []CatShare `json:"cats"` // sorted by amount, desc
	Fav      string     `json:"fav"`  // most visited merchant
	FavVisit int        `json:"fav_visits"`
	Flights  int        `json:"flights"`
	Cities   []string   `json:"cities"`  // trip destinations, not home city
	ViaBCC   int        `json:"via_bcc"` // travel purchases made inside the app
	Taxi     int        `json:"taxi_rides"`
	// Cashback hook, lower bound: 4% of travel+taxi outside the app, capped per month.
	// "earned" if the client has #TravelCard, "missed" if not, "" if below threshold.
	Hook       string `json:"hook"`
	HookAmount int    `json:"hook_amount"`
}

func buildRecap(c Client, today time.Time) Recap {
	txns := append(extract(c, today).Valid, history(c)...)
	rc := Recap{Year: today.Year(), Cities: []string{}}
	cats := map[string]int{}
	visits := map[string]int{}
	cities := map[string]bool{}
	perMonth := map[string]int{}
	for _, t := range txns {
		if t.Date[:4] != strconv.Itoa(rc.Year) {
			continue
		}
		rc.Ops++
		rc.Spend += t.Amount
		cat := category(t.MCC)
		cats[cat] += t.Amount
		if cat != "utilities" && cat != "taxi" { // taxi has its own slide
			visits[t.Merchant]++
		}
		switch k := travelKind(t.MCC); {
		case k == "airline":
			rc.Flights++
		case k == "taxi":
			rc.Taxi++
		}
		if k := travelKind(t.MCC); k == "hotel" && t.City != "" {
			cities[t.City] = true
		}
		if travelKind(t.MCC) != "" {
			if t.ViaBCC {
				rc.ViaBCC++
			} else {
				perMonth[t.Date[:7]] += t.Amount * cashbackPct / 100
			}
		}
	}
	for k, v := range cats {
		rc.Cats = append(rc.Cats, CatShare{k, v, 0})
	}
	sort.Slice(rc.Cats, func(i, j int) bool { return rc.Cats[i].Amount > rc.Cats[j].Amount })
	for i := range rc.Cats {
		if rc.Spend > 0 {
			rc.Cats[i].Pct = rc.Cats[i].Amount * 100 / rc.Spend
		}
	}
	for m, v := range visits {
		if v > rc.FavVisit || v == rc.FavVisit && m < rc.Fav {
			rc.Fav, rc.FavVisit = m, v
		}
	}
	for city := range cities {
		rc.Cities = append(rc.Cities, city)
	}
	sort.Strings(rc.Cities)
	for _, v := range perMonth {
		rc.HookAmount += min(v, cashbackCap)
	}
	switch {
	case rc.HookAmount < cashbackMinShow:
		rc.HookAmount = 0
	case c.has(SvcTravelCard):
		rc.Hook = "earned"
	default:
		rc.Hook = "missed"
	}
	return rc
}
