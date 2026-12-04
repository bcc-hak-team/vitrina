package main

import (
	"sort"
	"time"
)

const windowDays = 30 // a signal counts when 0 <= days ago < windowDays

// Travel kinds from MCC. MCC is an approximation of the bank's cashback category.
func travelKind(mcc int) string {
	switch {
	case mcc == 4511 || mcc >= 3000 && mcc <= 3302:
		return "airline"
	case mcc == 7011 || mcc >= 3501 && mcc <= 3999:
		return "hotel"
	case mcc == 7512 || mcc >= 3351 && mcc <= 3441:
		return "car_rental"
	case mcc == 4722:
		return "tour"
	case mcc == 4121:
		return "taxi"
	}
	return ""
}

// Categories we look at only to explain why we do NOT offer something.
func otherKind(mcc int) string {
	switch mcc {
	case 5541, 5542:
		return "fuel"
	case 7832:
		return "cinema"
	case 5399, 5310, 5311, 5964:
		return "marketplace"
	}
	return ""
}

type Signal struct {
	TxnID    string `json:"txn_id"`
	Merchant string `json:"merchant"`
	Kind     string `json:"kind"`
	Days     int    `json:"days"`
	Amount   int    `json:"amount"`
}

type Excluded struct {
	TxnID  string `json:"txn_id"`
	Kind   string `json:"kind,omitempty"`
	Reason string `json:"reason"`
}

type Extracted struct {
	Signals  []Signal        // travel purchases in window, not via BCC, newest first
	Excluded []Excluded      // rejected transactions with a reason
	Other    map[string]bool // fuel/cinema/marketplace seen in window
	Valid    []Txn           // clean transactions for the feed, newest first
}

func extract(c Client, today time.Time) Extracted {
	ex := Extracted{Other: map[string]bool{}}
	seen := map[string]bool{}
	for _, t := range c.Txns {
		kind := travelKind(t.MCC)
		d, err := time.Parse(dateLayout, t.Date)
		days := int(today.Sub(d).Hours() / 24)
		reason := ""
		switch {
		case t.ID == "" || seen[t.ID]:
			reason = "дубликат или пустой id"
		case err != nil:
			reason = "некорректная дата"
		case t.Status != "":
			reason = "статус " + t.Status
		case t.Amount <= 0:
			reason = "некорректная сумма"
		case days < 0:
			reason = "дата позже демо-даты"
		}
		seen[t.ID] = true
		if reason != "" {
			ex.Excluded = append(ex.Excluded, Excluded{t.ID, kind, reason})
			continue
		}
		ex.Valid = append(ex.Valid, t)
		if kind == "" {
			if o := otherKind(t.MCC); o != "" && days < windowDays {
				ex.Other[o] = true
			}
			continue
		}
		switch {
		case days >= windowDays:
			ex.Excluded = append(ex.Excluded, Excluded{t.ID, kind, "старше 30 дней"})
		case t.ViaBCC:
			ex.Excluded = append(ex.Excluded, Excluded{t.ID, kind, "оплачено в приложении BCC"})
		default:
			ex.Signals = append(ex.Signals, Signal{t.ID, t.Merchant, kind, days, t.Amount})
		}
	}
	sort.SliceStable(ex.Signals, func(i, j int) bool { return ex.Signals[i].Days < ex.Signals[j].Days })
	sort.SliceStable(ex.Valid, func(i, j int) bool { return ex.Valid[i].Date > ex.Valid[j].Date })
	return ex
}
