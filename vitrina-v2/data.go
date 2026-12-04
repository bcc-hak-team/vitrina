package main

import (
	"encoding/json"
	"errors"
	"fmt"
	"io/fs"
	"os"
	"time"
)

// DemoDate is fixed so the demo never depends on today's date.
const DemoDate = "2026-12-03"

func demoToday() time.Time {
	t, _ := time.Parse(dateLayout, DemoDate)
	return t
}

const dateLayout = "2006-01-02"

type Txn struct {
	ID       string `json:"id"`
	Date     string `json:"date"`
	Merchant string `json:"merchant"`
	MCC      int    `json:"mcc"`
	Amount   int    `json:"amount"`
	City     string `json:"city"`
	Country  string `json:"country,omitempty"` // merchant country, ISO2; "" = KZ. Not the trip destination.
	ViaBCC   bool   `json:"via_bcc,omitempty"` // paid inside the bcc.kz app
	Status   string `json:"status,omitempty"`  // "" = ok; declined/reversed are excluded
}

type Client struct {
	ID         string       `json:"id"`
	Name       string       `json:"name"`
	Lang       string       `json:"lang"`
	Card       string       `json:"card"`
	Products   []string     `json:"products"`
	SeedHidden []string     `json:"seed_hidden,omitempty"`
	Note       string       `json:"note"`
	Year       *YearProfile `json:"year,omitempty"` // synthetic history for the recap only
	Txns       []Txn        `json:"txns"`
}

func (c Client) has(product string) bool {
	for _, p := range c.Products {
		if p == product {
			return true
		}
	}
	return false
}

func loadClients(path string) ([]Client, map[string]Client, error) {
	b, err := os.ReadFile(path)
	if errors.Is(err, fs.ErrNotExist) {
		b, err = bundled.ReadFile(path)
	}
	if err != nil {
		return nil, nil, err
	}
	var list []Client
	if err := json.Unmarshal(b, &list); err != nil {
		return nil, nil, fmt.Errorf("%s: %w", path, err)
	}
	byID := map[string]Client{}
	for _, c := range list {
		if c.ID == "" || byID[c.ID].ID != "" {
			return nil, nil, fmt.Errorf("client id %q empty or duplicate", c.ID)
		}
		if c.Lang != "ru" && c.Lang != "kk" {
			return nil, nil, fmt.Errorf("client %s: lang must be ru or kk", c.ID)
		}
		byID[c.ID] = c
	}
	return list, byID, nil
}
