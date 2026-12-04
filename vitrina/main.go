package main

import (
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"errors"
	"io"
	"log"
	"net/http"
	"os"
	"strings"
	"sync"
	"time"
)

func loadClients(path string) (map[string]Client, []Client, error) {
	data, err := os.ReadFile(path)
	if err != nil {
		return nil, nil, err
	}
	var list []Client
	if err := json.Unmarshal(data, &list); err != nil {
		return nil, nil, err
	}
	byID := map[string]Client{}
	for _, c := range list {
		byID[c.ID] = c
	}
	return byID, list, nil
}
func writeJSON(w http.ResponseWriter, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")
	json.NewEncoder(w).Encode(v)
}
func readJSON(w http.ResponseWriter, r *http.Request, v any) error {
	if !strings.HasPrefix(r.Header.Get("Content-Type"), "application/json") {
		return errors.New("JSON required")
	}
	d := json.NewDecoder(http.MaxBytesReader(w, r.Body, 4096))
	d.DisallowUnknownFields()
	if err := d.Decode(v); err != nil {
		return err
	}
	if d.Decode(new(any)) != io.EOF {
		return errors.New("one JSON object required")
	}
	return nil
}

type Draft struct {
	Country   string `json:"country"`
	Start     string `json:"start"`
	End       string `json:"end"`
	Travelers int    `json:"travelers"`
	Consent   bool   `json:"consent"`
}

func (d Draft) valid(now time.Time) bool {
	countries := map[string]bool{"TR": true, "AE": true, "GE": true, "TH": true, "OTHER": true}
	start, e1 := time.Parse(time.DateOnly, d.Start)
	end, e2 := time.Parse(time.DateOnly, d.End)
	return countries[d.Country] && e1 == nil && e2 == nil && !start.Before(now) && !start.After(now.AddDate(1, 0, 0)) && !end.Before(start) && end.Sub(start) <= 90*24*time.Hour && d.Travelers >= 1 && d.Travelers <= 6 && d.Consent
}

type State struct {
	Seen      bool   `json:"seen"`
	Opened    bool   `json:"opened"`
	Dismissed bool   `json:"dismissed"`
	Draft     *Draft `json:"draft,omitempty"`
	Source    string `json:"source"`
}
type session struct {
	Clients map[string]*State
	Expires time.Time
}
type app struct {
	clients    map[string]Client
	list       []Client
	now        time.Time
	model, url string
	mu         sync.Mutex
	sessions   map[string]*session
}

func (a *app) state(w http.ResponseWriter, r *http.Request, id string) *State {
	// Caller holds a.mu. This memory-only store belongs to a local demonstration.
	cookie, _ := r.Cookie("moments_session")
	sid := ""
	if cookie != nil {
		sid = cookie.Value
	}
	s := a.sessions[sid]
	if s == nil || time.Now().After(s.Expires) {
		for key, old := range a.sessions {
			if time.Now().After(old.Expires) {
				delete(a.sessions, key)
			}
		}
		if len(a.sessions) >= 1000 {
			for key := range a.sessions {
				delete(a.sessions, key)
				break
			}
		}
		buf := make([]byte, 24)
		if _, err := rand.Read(buf); err != nil {
			panic(err)
		}
		sid = hex.EncodeToString(buf)
		s = &session{Clients: map[string]*State{}, Expires: time.Now().Add(24 * time.Hour)}
		a.sessions[sid] = s
		http.SetCookie(w, &http.Cookie{Name: "moments_session", Value: sid, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode, MaxAge: 86400})
	}
	if s.Clients[id] == nil {
		s.Clients[id] = &State{Source: "rules"}
	}
	return s.Clients[id]
}
func (a *app) routes() http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /clients", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, map[string]any{"clients": a.list, "date": a.now.Format(time.DateOnly), "model_configured": a.model != ""})
	})
	mux.HandleFunc("GET /clients/{id}/offers", func(w http.ResponseWriter, r *http.Request) {
		c, ok := a.clients[r.PathValue("id")]
		if !ok {
			http.NotFound(w, r)
			return
		}
		a.mu.Lock()
		defer a.mu.Unlock()
		state := a.state(w, r, c.ID)
		offers := Offers(c, a.now)
		if state.Dismissed || state.Draft != nil {
			offers = []Offer{}
		}
		if len(offers) > 0 {
			state.Seen = true
		}
		writeJSON(w, map[string]any{"offers": offers, "state": state})
	})
	mux.HandleFunc("POST /clients/{id}/{action}", func(w http.ResponseWriter, r *http.Request) {
		c, ok := a.clients[r.PathValue("id")]
		if !ok {
			http.NotFound(w, r)
			return
		}
		action := r.PathValue("action")
		if action == "plan" {
			var input Context
			if readJSON(w, r, &input) != nil {
				http.Error(w, "invalid input", 400)
				return
			}
			if len(Offers(c, a.now)) == 0 {
				http.Error(w, "no travel signal", 409)
				return
			}
			plan := makePlan(r.Context(), input, a.model, a.url)
			a.mu.Lock()
			defer a.mu.Unlock()
			s := a.state(w, r, c.ID)
			if s.Dismissed || s.Draft != nil {
				http.Error(w, "journey is closed", 409)
				return
			}
			s.Opened = true
			s.Source = plan.Source
			writeJSON(w, plan)
			return
		}
		var draft Draft
		if action == "prepare" {
			if readJSON(w, r, &draft) != nil || !draft.valid(a.now) {
				http.Error(w, "invalid travel details", 400)
				return
			}
		} else {
			var empty struct{}
			if readJSON(w, r, &empty) != nil {
				http.Error(w, "invalid input", 400)
				return
			}
		}
		a.mu.Lock()
		defer a.mu.Unlock()
		s := a.state(w, r, c.ID)
		switch action {
		case "dismiss":
			s.Dismissed = true
		case "reset":
			*s = State{Source: "rules"}
		case "prepare":
			if len(Offers(c, a.now)) == 0 || s.Dismissed || !s.Opened {
				http.Error(w, "open travel preparation first", 409)
				return
			}
			// Repeating the same completion is idempotent; overwrites require reset.
			if s.Draft != nil && *s.Draft != draft {
				http.Error(w, "draft already prepared", 409)
				return
			}
			s.Draft = &draft
		default:
			http.NotFound(w, r)
			return
		}
		writeJSON(w, s)
	})
	mux.Handle("GET /", http.FileServer(http.Dir("web")))
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("X-Content-Type-Options", "nosniff")
		w.Header().Set("Referrer-Policy", "no-referrer")
		w.Header().Set("Content-Security-Policy", "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'")
		if r.Method == "POST" && r.Header.Get("Origin") != "" && r.Header.Get("Origin") != "http://"+r.Host && r.Header.Get("Origin") != "https://"+r.Host {
			http.Error(w, "origin rejected", 403)
			return
		}
		mux.ServeHTTP(w, r)
	})
}
func main() {
	byID, list, err := loadClients("clients.json")
	if err != nil {
		log.Fatal(err)
	}
	date := os.Getenv("DEMO_DATE")
	if date == "" {
		date = "2026-12-03"
	}
	now, err := time.Parse(time.DateOnly, date)
	if err != nil {
		log.Fatal("DEMO_DATE must be YYYY-MM-DD")
	}
	url := os.Getenv("OLLAMA_URL")
	if url == "" {
		url = "http://localhost:11434"
	}
	a := &app{clients: byID, list: list, now: now, model: os.Getenv("OLLAMA_MODEL"), url: url, sessions: map[string]*session{}}
	addr := os.Getenv("ADDR")
	if addr == "" {
		addr = "127.0.0.1:8080"
	}
	server := &http.Server{Addr: addr, Handler: a.routes(), ReadHeaderTimeout: 5 * time.Second, ReadTimeout: 10 * time.Second, WriteTimeout: 15 * time.Second, IdleTimeout: 60 * time.Second}
	log.Println("BCC Moments demo: http://" + addr)
	log.Fatal(server.ListenAndServe())
}
