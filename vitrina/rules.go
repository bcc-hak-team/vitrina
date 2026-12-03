package main

type Txn struct {
	Date     string `json:"date"`
	Merchant string `json:"merchant"`
	MCC      int    `json:"mcc"`
	Amount   int    `json:"amount"` // KZT
	City     string `json:"city,omitempty"`
	ViaBCC   bool   `json:"via_bcc,omitempty"` // already paid through a BCC service
}

type Client struct {
	ID   string `json:"id"`
	Name string `json:"name"`
	Lang string `json:"lang"` // ru | kk
	Txns []Txn  `json:"txns"`
}

type Offer struct {
	Service string `json:"service"` // travel | entertainment | auto_insurance | mall
	Trigger string `json:"trigger"` // merchant that caused the offer, shown to the jury
	City    string `json:"city,omitempty"`
	Text    string `json:"text"`
}

const maxOffers = 2 // don't spam the client

func isAirline(mcc int) bool     { return mcc == 4511 || (mcc >= 3000 && mcc <= 3350) }
func isCinema(mcc int) bool      { return mcc == 7832 }
func isFuel(mcc int) bool        { return mcc == 5541 || mcc == 5542 }
func isInsurance(mcc int) bool   { return mcc == 6300 }
func isMarketplace(mcc int) bool { return mcc == 5399 || mcc == 5310 || mcc == 5311 || mcc == 5964 }

// Offers is deterministic: the LLM only words the text later, it never decides.
// shortcut: no date window, scans the whole history; add "last N days" with real data.
func Offers(c Client) []Offer {
	out := []Offer{} // JSON [] not null for the frontend
	seen := map[string]bool{}
	add := func(o Offer) {
		if !seen[o.Service] && len(out) < maxOffers {
			seen[o.Service] = true
			out = append(out, o)
		}
	}

	fuel, mallSum, mallLast, insured := 0, 0, "", false
	for _, t := range c.Txns {
		switch {
		case t.ViaBCC:
			// already uses our service — nothing to sell
		case isAirline(t.MCC):
			add(Offer{Service: "travel", Trigger: t.Merchant, City: t.City})
		case isCinema(t.MCC):
			add(Offer{Service: "entertainment", Trigger: t.Merchant})
		case isFuel(t.MCC):
			fuel++
		case isInsurance(t.MCC):
			insured = true
		case isMarketplace(t.MCC):
			mallSum += t.Amount
			mallLast = t.Merchant
		}
	}
	if fuel >= 3 && !insured {
		add(Offer{Service: "auto_insurance", Trigger: "АЗС"})
	}
	if mallSum >= 50000 {
		add(Offer{Service: "mall", Trigger: mallLast})
	}
	return out
}
