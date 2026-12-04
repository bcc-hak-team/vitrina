package main

import (
	"bytes"
	"context"
	"encoding/json"
	"io"
	"net/http"
	"strings"
	"time"
)

type Context struct {
	Family  bool `json:"family"`
	Sport   bool `json:"sport"`
	Insured bool `json:"insured"`
}
type Plan struct {
	Context Context  `json:"context"`
	Items   []string `json:"items"`
	Source  string   `json:"source"`
}

// Explicit user choices avoid interpreting negation or leaking free text to a model.
func planFor(ctx Context) Plan {
	items := []string{"documents", "baggage", "insurance"}
	if ctx.Insured {
		items[2] = "coverage"
	}
	if ctx.Family {
		items = append([]string{"children"}, items...)
	}
	if ctx.Sport {
		items = append([]string{"sport"}, items...)
	}
	return Plan{Context: ctx, Items: items, Source: "rules"}
}

// The model prioritizes a verified checklist. It receives booleans and item IDs,
// never client history, names, amounts, destination or arbitrary user text.
// Only a permutation of the complete approved checklist is accepted.
func makePlan(ctx context.Context, input Context, model, baseURL string) Plan {
	fallback := planFor(input)
	if model == "" {
		return fallback
	}
	signals, _ := json.Marshal(fallback)
	body, _ := json.Marshal(map[string]any{
		"model": model, "stream": false, "format": "json",
		"prompt":  "Prioritize this travel preparation checklist for the context. Return only JSON {\"items\":[...]}. Include EVERY supplied item ID exactly once, no other IDs. Prioritize special needs, then insurance or coverage, then general preparation. Input: " + string(signals),
		"options": map[string]any{"temperature": 0},
	})
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, strings.TrimRight(baseURL, "/")+"/api/generate", bytes.NewReader(body))
	if err != nil {
		return fallback
	}
	req.Header.Set("Content-Type", "application/json")
	resp, err := (&http.Client{Timeout: 4 * time.Second}).Do(req)
	if err != nil {
		return fallback
	}
	defer resp.Body.Close()
	var envelope struct {
		Response string `json:"response"`
	}
	if resp.StatusCode != 200 || json.NewDecoder(io.LimitReader(resp.Body, 16384)).Decode(&envelope) != nil {
		return fallback
	}
	var result struct {
		Items []string `json:"items"`
	}
	if json.Unmarshal([]byte(envelope.Response), &result) != nil || len(result.Items) != len(fallback.Items) {
		return fallback
	}
	allowed := map[string]bool{}
	for _, id := range fallback.Items {
		allowed[id] = true
	}
	for _, id := range result.Items {
		if !allowed[id] {
			return fallback
		}
		delete(allowed, id)
	}
	fallback.Items = result.Items
	fallback.Source = "ollama"
	return fallback
}
