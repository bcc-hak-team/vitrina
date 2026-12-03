package main

import (
	"sort"
	"strings"
	"time"
)

const (
	SvcInsurance  = "travel_insurance"
	SvcTravelCard = "travelcard"

	maxOnScreen = 2 // cards on one screen; NOT a frequency cap (that is the 30-day hide)

	// #TravelCard terms, bcc.kz/personal/cards/travelcard (checked 2026-12-03):
	// 4% on air tickets, hotels, car rental, tours, taxi; max 50 000 ₸ per month.
	// 7% "travel in Kazakhstan" and 1.5% "on everything" are deliberately ignored: lower-bound estimate.
	cashbackPct     = 4
	cashbackCap     = 50000
	cashbackMinShow = 2000
)

var services = map[string]bool{SvcInsurance: true, SvcTravelCard: true}

type EstLine struct {
	TxnID    string `json:"txn_id"`
	Merchant string `json:"merchant"`
	Kind     string `json:"kind"`
	Amount   int    `json:"amount"`
	Cashback int    `json:"cashback"`
}

type Estimate struct {
	Lines  []EstLine `json:"lines"`
	Spend  int       `json:"spend"`
	Total  int       `json:"total"`
	Capped bool      `json:"capped"`
	Pct    int       `json:"pct"`
}

type Offer struct {
	ID       string    `json:"id"`
	Service  string    `json:"service"`
	Priority int       `json:"priority"`
	Trigger  Signal    `json:"trigger"`
	Estimate *Estimate `json:"estimate,omitempty"`
}

type Rejected struct {
	Service string `json:"service"`
	Reason  string `json:"reason"`
	Hidden  bool   `json:"hidden,omitempty"` // jury can unhide
}

type Decision struct {
	Offers   []Offer
	Rejected []Rejected
	Ex       Extracted
}

func serviceOf(offerID string) string { return strings.SplitN(offerID, "-", 2)[0] }

// Decide is pure: same client, date and state give the same result.
func Decide(c Client, today time.Time, hidden map[string]bool, done map[string]bool) Decision {
	ex := extract(c, today)
	var d Decision
	d.Ex = ex
	consider := func(o Offer) {
		switch {
		case hidden[o.Service]:
			d.Rejected = append(d.Rejected, Rejected{o.Service, "скрыто клиентом на 30 дней", true})
		case done[o.ID]:
			d.Rejected = append(d.Rejected, Rejected{o.Service, "черновик уже сохранён", false})
		default:
			d.Offers = append(d.Offers, o)
		}
	}

	// A. Travel insurance: newest air ticket in window, not via BCC.
	var air []Signal
	for _, s := range ex.Signals {
		if s.Kind == "airline" {
			air = append(air, s)
		}
	}
	if len(air) == 0 {
		d.Rejected = append(d.Rejected, Rejected{SvcInsurance, "нет авиабилета за 30 дней, оплаченного не в приложении BCC", false})
	} else {
		if len(air) > 1 {
			d.Rejected = append(d.Rejected, Rejected{SvcInsurance, "ещё билетов: " + itoa(len(air)-1) + " — одна подсказка по самому свежему", false})
		}
		consider(Offer{ID: SvcInsurance + "-" + air[0].TxnID, Service: SvcInsurance, Priority: 2, Trigger: air[0]})
	}

	// B. #TravelCard: lower-bound cashback on travel and taxi spend.
	if c.has(SvcTravelCard) {
		d.Rejected = append(d.Rejected, Rejected{SvcTravelCard, "#TravelCard уже есть", false})
	} else if est := estimate(ex.Signals); est.Total < cashbackMinShow {
		d.Rejected = append(d.Rejected, Rejected{SvcTravelCard, "оценка " + itoa(est.Total) + " ₸ ниже порога " + itoa(cashbackMinShow) + " ₸", false})
	} else {
		consider(Offer{ID: SvcTravelCard, Service: SvcTravelCard, Priority: 1, Trigger: ex.Signals[0], Estimate: &est})
	}

	// Directions we deliberately do not offer: explain instead of guessing.
	if ex.Other["fuel"] {
		d.Rejected = append(d.Rejected, Rejected{"auto_insurance", "заправка не доказывает, что есть машина; нет платежа ≠ нет полиса; ОГПО в приложении не подтверждено", false})
	}
	if ex.Other["cinema"] {
		d.Rejected = append(d.Rejected, Rejected{"entertainment", "продажа билетов в приложении не подтверждена на bcc.kz", false})
	}
	if ex.Other["marketplace"] {
		d.Rejected = append(d.Rejected, Rejected{"mall", "покупка на маркетплейсе не раскрывает товар; условия BCC Mall не найдены", false})
	}

	sort.SliceStable(d.Offers, func(i, j int) bool { return d.Offers[i].Priority > d.Offers[j].Priority })
	if len(d.Offers) > maxOnScreen {
		for _, o := range d.Offers[maxOnScreen:] {
			d.Rejected = append(d.Rejected, Rejected{o.Service, "не больше 2 карточек на экране", false})
		}
		d.Offers = d.Offers[:maxOnScreen]
	}
	return d
}

func estimate(sigs []Signal) Estimate {
	e := Estimate{Pct: cashbackPct}
	for _, s := range sigs {
		cb := s.Amount * cashbackPct / 100
		e.Lines = append(e.Lines, EstLine{s.TxnID, s.Merchant, s.Kind, s.Amount, cb})
		e.Spend += s.Amount
		e.Total += cb
	}
	if e.Total > cashbackCap {
		e.Total, e.Capped = cashbackCap, true
	}
	return e
}
