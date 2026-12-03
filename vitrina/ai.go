package main

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"regexp"
	"strings"
	"time"
)

// The model's only job: turn the client's own trip description into form fields.
// It never picks products, computes money, writes offer copy or sees names, amounts or transactions.

type Trip struct {
	Country    string `json:"country,omitempty"`
	Start      string `json:"start,omitempty"`
	End        string `json:"end,omitempty"`
	Travellers int    `json:"travellers,omitempty"`
}

type TripResult struct {
	Trip    Trip     `json:"trip"`
	Source  string   `json:"source"` // model | off | error
	Dropped []string `json:"dropped,omitempty"`
	Error   string   `json:"error,omitempty"`
}

type genFunc func(ctx context.Context, prompt string) (string, error)

const maxTripText = 300

var longDigits = regexp.MustCompile(`\d(?:[ -]?\d){9,}`) // card, phone, IIN; dates have only 8 digits

func tripPrompt(text string, today time.Time) string {
	text = longDigits.ReplaceAllString(text, "[скрыто]")
	if r := []rune(text); len(r) > maxTripText {
		text = string(r[:maxTripText])
	}
	return "Извлеки данные о поездке из текста клиента. Верни только JSON с полями: " +
		"country — код страны назначения ISO 3166-1 alpha-2; start и end — даты YYYY-MM-DD; travellers — число путешественников. " +
		"Сегодня " + today.Format(dateLayout) + "; если год не указан, выбери ближайшую будущую дату. " +
		"Поле, которого нет в тексте, не включай. Других полей не добавляй.\nТекст: «" + text + "»"
}

func ParseTrip(ctx context.Context, gen genFunc, text string, today time.Time) TripResult {
	if gen == nil {
		return TripResult{Source: "off"}
	}
	raw, err := gen(ctx, tripPrompt(text, today))
	if err != nil {
		return TripResult{Source: "error", Error: "модель недоступна"}
	}
	var t Trip
	dec := json.NewDecoder(strings.NewReader(raw))
	dec.DisallowUnknownFields() // an invented "product" or "price" rejects the whole answer
	if err := dec.Decode(&t); err != nil || dec.More() {
		return TripResult{Source: "error", Error: "ответ модели не по контракту"}
	}
	t, dropped := cleanTrip(t, today)
	return TripResult{Trip: t, Source: "model", Dropped: dropped}
}

// cleanTrip drops fields that fail the same checks the confirm step uses.
func cleanTrip(t Trip, today time.Time) (Trip, []string) {
	var dropped []string
	if t.Country != "" && !knownCountry(t.Country) {
		t.Country, dropped = "", append(dropped, "country")
	}
	start, errS := time.Parse(dateLayout, t.Start)
	if t.Start != "" && (errS != nil || start.Before(today)) {
		t.Start, dropped = "", append(dropped, "start")
	}
	end, errE := time.Parse(dateLayout, t.End)
	if t.End != "" && (errE != nil || t.Start != "" && (end.Before(start) || end.Sub(start) > 365*24*time.Hour)) {
		t.End, dropped = "", append(dropped, "end")
	}
	if t.Travellers != 0 && (t.Travellers < 1 || t.Travellers > 9) {
		t.Travellers, dropped = 0, append(dropped, "travellers")
	}
	return t, dropped
}

// validTrip is the strict check before saving a draft: every field required.
func validTrip(t Trip, today time.Time) error {
	c, dropped := cleanTrip(t, today)
	if len(dropped) > 0 || c.Country == "" || c.Start == "" || c.End == "" || c.Travellers == 0 {
		return fmt.Errorf("проверьте страну, даты (не раньше %s, не дольше года) и число путешественников (1–9)", today.Format(dateLayout))
	}
	return nil
}

var tripSchema = json.RawMessage(`{"type":"object","properties":{"country":{"type":"string"},"start":{"type":"string"},"end":{"type":"string"},"travellers":{"type":"integer"}},"additionalProperties":false}`)

func ollamaGen(url, model string) genFunc {
	client := &http.Client{Timeout: 10 * time.Second}
	return func(ctx context.Context, prompt string) (string, error) {
		body, _ := json.Marshal(map[string]any{
			"model": model, "prompt": prompt, "stream": false, "format": tripSchema,
			"options": map[string]any{"temperature": 0},
		})
		req, err := http.NewRequestWithContext(ctx, http.MethodPost, url+"/api/generate", bytes.NewReader(body))
		if err != nil {
			return "", err
		}
		req.Header.Set("Content-Type", "application/json")
		resp, err := client.Do(req)
		if err != nil {
			return "", err
		}
		defer resp.Body.Close()
		if resp.StatusCode != http.StatusOK {
			return "", fmt.Errorf("ollama: %s", resp.Status)
		}
		var out struct {
			Response string `json:"response"`
		}
		if err := json.NewDecoder(resp.Body).Decode(&out); err != nil {
			return "", err
		}
		return out.Response, nil
	}
}
