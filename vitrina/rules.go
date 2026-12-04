package main

import "time"

type Txn struct {
	Date     string `json:"date"`
	Merchant string `json:"merchant"`
	MCC      int    `json:"mcc"`
	Amount   int    `json:"amount"`
	City     string `json:"city,omitempty"`
	ViaBCC   bool   `json:"via_bcc,omitempty"`
}
type Client struct {
	ID   string `json:"id"`
	Name string `json:"name"`
	Lang string `json:"lang"`
	Txns []Txn  `json:"txns"`
}
type Offer struct {
	Service string `json:"service"`
	Trigger string `json:"trigger"`
	Date    string `json:"date"`
}

func isAirline(mcc int) bool { return mcc == 4511 || (mcc >= 3000 && mcc <= 3350) }

// A merchant's city is not a destination. A payment is only a reason to ask.
// The fixed demo clock keeps the synthetic fixtures reproducible.
func Offers(c Client, now time.Time) []Offer {
	out := []Offer{}
	var latest time.Time
	for _, t := range c.Txns {
		date, err := time.Parse(time.DateOnly, t.Date)
		if err != nil || date.After(now) || date.Before(now.AddDate(0, 0, -14)) || !isAirline(t.MCC) || t.ViaBCC || t.Amount <= 0 {
			continue
		}
		if date.After(latest) {
			latest = date
			out = []Offer{{Service: "travel", Trigger: t.Merchant, Date: t.Date}}
		}
	}
	return out
}
