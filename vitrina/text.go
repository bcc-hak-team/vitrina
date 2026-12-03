package main

import (
	"bytes"
	"encoding/json"
	"net/http"
	"os"
	"strings"
	"time"
)

// Templates are the fallback, so the demo works with no LLM at all.
var templates = map[string]map[string]string{
	"ru": {
		"travel":         "Летите в {city}? Оформите страховку путешественника в 2 клика, а отель — в BCC Travel с кэшбэком.",
		"entertainment":  "Следующий билет в кино можно купить прямо в bcc.kz — с кэшбэком.",
		"auto_insurance": "Вы часто за рулём — оформите ОГПО или КАСКО прямо в приложении за пару минут.",
		"mall":           "Покупаете онлайн? В BCC Mall то же самое — с кэшбэком и рассрочкой.",
	},
	"kk": {
		"travel":         "{city} сапарына дайынсыз ба? Сақтандыруды 2 басумен рәсімдеңіз, ал қонақүйді BCC Travel-да кэшбэкпен брондаңыз.",
		"entertainment":  "Келесі кино билетін bcc.kz арқылы кэшбэкпен алыңыз.",
		"auto_insurance": "Көлікті жиі пайдаланасыз — ОГПО немесе КАСКО-ны қосымшада бірнеше минутта рәсімдеңіз.",
		"mall":           "Онлайн сатып аласыз ба? BCC Mall-да да бар — кэшбэк пен бөліп төлеу.",
	},
}

func templateText(lang string, o Offer) string {
	t, ok := templates[lang]
	if !ok {
		t = templates["ru"]
	}
	return strings.ReplaceAll(t[o.Service], "{city}", o.City)
}

var httpClient = &http.Client{Timeout: 15 * time.Second}

// Text rewrites the template with a local Ollama model if OLLAMA_MODEL is set.
// Only service, city and language leave this function: no name, merchant or amounts.
func Text(lang string, o Offer) string {
	base := templateText(lang, o)
	model := os.Getenv("OLLAMA_MODEL")
	if model == "" {
		return base
	}
	url := os.Getenv("OLLAMA_URL")
	if url == "" {
		url = "http://localhost:11434"
	}
	langName := map[string]string{"kk": "казахском"}[lang]
	if langName == "" {
		langName = "русском"
	}
	prompt := "Перепиши это предложение банка клиенту на " + langName +
		" языке, дружелюбно, максимум 2 предложения, не добавляй цифр и фактов: " + base

	body, _ := json.Marshal(map[string]any{"model": model, "prompt": prompt, "stream": false})
	resp, err := httpClient.Post(url+"/api/generate", "application/json", bytes.NewReader(body))
	if err != nil {
		return base
	}
	defer resp.Body.Close()
	var r struct {
		Response string `json:"response"`
	}
	if resp.StatusCode != http.StatusOK || json.NewDecoder(resp.Body).Decode(&r) != nil || strings.TrimSpace(r.Response) == "" {
		return base
	}
	return strings.TrimSpace(r.Response)
}
