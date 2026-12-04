package main

import (
	"embed"
	"encoding/json"
	"errors"
	"io"
	"io/fs"
	"log"
	"net/http"
	"os"
	"strconv"
)

type app struct {
	list   []Client
	byID   map[string]Client
	store  *Store
	gen    genFunc // nil = no model
	model  string
	static fs.FS
}

// Files are baked into the binary so hosts that ship only the binary (Vercel) still serve the UI.
//
//go:embed clients.json web
var bundled embed.FS

// staticFS serves web/ from disk when present (edits show without restart), else the embedded copy.
func staticFS() fs.FS {
	if _, err := os.Stat("web/index.html"); err == nil {
		return os.DirFS("web")
	}
	sub, _ := fs.Sub(bundled, "web")
	return sub
}

func main() {
	list, byID, err := loadClients("clients.json")
	if err != nil {
		log.Fatal(err)
	}
	a := &app{list: list, byID: byID, store: NewStore(), model: "off", static: staticFS()}
	if m := os.Getenv("OLLAMA_MODEL"); m != "" {
		url := os.Getenv("OLLAMA_URL")
		if url == "" {
			url = "http://localhost:11434"
		}
		a.gen, a.model = ollamaGen(url, m), "ollama:"+m
	}
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}
	log.Printf("vitrina on :%s, demo date %s, model %s", port, DemoDate, a.model)
	log.Fatal(http.ListenAndServe(":"+port, a.routes()))
}

func (a *app) routes() http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /api/clients", a.clients)
	mux.HandleFunc("GET /api/clients/{id}/home", a.home)
	mux.HandleFunc("GET /api/clients/{id}/recap", a.recap)
	mux.HandleFunc("POST /api/clients/{id}/offers/{offer}/open", a.open)
	mux.HandleFunc("POST /api/clients/{id}/offers/{offer}/complete", a.complete)
	mux.HandleFunc("POST /api/clients/{id}/hide/{service}", a.hide)
	mux.HandleFunc("POST /api/clients/{id}/unhide/{service}", a.unhide)
	mux.HandleFunc("POST /api/parse-trip", a.parseTrip)
	mux.HandleFunc("POST /api/reset", a.reset)
	mux.Handle("GET /", http.FileServerFS(a.static))
	return mux
}

func writeJSON(w http.ResponseWriter, code int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(code)
	json.NewEncoder(w).Encode(v)
}

func fail(w http.ResponseWriter, code int, msg string) {
	writeJSON(w, code, map[string]string{"error": msg})
}

// readBody decodes an optional small JSON body.
func readBody(w http.ResponseWriter, r *http.Request, v any) error {
	r.Body = http.MaxBytesReader(w, r.Body, 4096)
	err := json.NewDecoder(r.Body).Decode(v)
	if errors.Is(err, io.EOF) { // no body is fine
		return nil
	}
	return err
}

func (a *app) client(w http.ResponseWriter, r *http.Request) (Client, bool) {
	c, ok := a.byID[r.PathValue("id")]
	if !ok {
		fail(w, http.StatusNotFound, "клиент не найден")
	}
	return c, ok
}

func (a *app) clients(w http.ResponseWriter, r *http.Request) {
	type brief struct {
		ID   string `json:"id"`
		Name string `json:"name"`
		Lang string `json:"lang"`
		Note string `json:"note"`
	}
	out := []brief{}
	for _, c := range a.list {
		out = append(out, brief{c.ID, c.Name, c.Lang, c.Note})
	}
	writeJSON(w, 200, map[string]any{"demo_date": DemoDate, "window_days": windowDays, "model": a.model, "clients": out, "countries": countries})
}

func (a *app) home(w http.ResponseWriter, r *http.Request) {
	c, ok := a.client(w, r)
	if !ok {
		return
	}
	lang := r.URL.Query().Get("lang")
	if lang != "ru" && lang != "kk" {
		lang = c.Lang
	}
	sid := sessionID(w, r)
	var d Decision
	var events map[string]int
	var drafts []*Draft
	a.store.With(sid, c, func(sess *session, st *clientState) {
		d = Decide(c, demoToday(), st.hidden, st.doneSet())
		sess.events["shown"] += len(d.Offers)
		events = copyMap(sess.events)
		for _, dr := range st.done {
			drafts = append(drafts, dr)
		}
	})
	cards := []Card{}
	for _, o := range d.Offers {
		cards = append(cards, render(lang, o))
	}
	txns := d.Ex.Valid
	if len(txns) > 8 {
		txns = txns[:8]
	}
	writeJSON(w, 200, map[string]any{
		"client": map[string]any{"id": c.ID, "name": c.Name, "lang": c.Lang, "card": c.Card, "products": c.Products},
		"lang":   lang, "txns": txns, "offers": cards, "drafts": drafts,
		"debug": map[string]any{
			"demo_date": DemoDate, "window_days": windowDays, "model": a.model,
			"signals": d.Ex.Signals, "excluded": d.Ex.Excluded, "rejected": d.Rejected, "events": events,
		},
	})
}

func (a *app) recap(w http.ResponseWriter, r *http.Request) {
	if c, ok := a.client(w, r); ok {
		writeJSON(w, 200, buildRecap(c, demoToday()))
	}
}

// current returns the offer if it is on the client's screen right now.
func current(c Client, st *clientState, offerID string) (Offer, bool) {
	for _, o := range Decide(c, demoToday(), st.hidden, st.doneSet()).Offers {
		if o.ID == offerID {
			return o, true
		}
	}
	return Offer{}, false
}

func (a *app) open(w http.ResponseWriter, r *http.Request) {
	c, ok := a.client(w, r)
	if !ok {
		return
	}
	found := false
	a.store.With(sessionID(w, r), c, func(sess *session, st *clientState) {
		if _, found = current(c, st, r.PathValue("offer")); found {
			sess.events["opened"]++
		}
	})
	if !found {
		fail(w, http.StatusConflict, "предложение уже недоступно")
		return
	}
	writeJSON(w, 200, map[string]bool{"ok": true})
}

func (a *app) complete(w http.ResponseWriter, r *http.Request) {
	c, ok := a.client(w, r)
	if !ok {
		return
	}
	offerID := r.PathValue("offer")
	var trip Trip
	if err := readBody(w, r, &trip); err != nil {
		fail(w, http.StatusBadRequest, "некорректный запрос")
		return
	}
	var draft *Draft
	repeat, code, msg := false, 0, ""
	a.store.With(sessionID(w, r), c, func(sess *session, st *clientState) {
		if dr := st.done[offerID]; dr != nil { // repeated confirm: same draft, nothing new
			draft, repeat = dr, true
			sess.events["repeat_confirm"]++
			return
		}
		o, found := current(c, st, offerID)
		if !found {
			code, msg = http.StatusConflict, "предложение уже недоступно"
			return
		}
		dr := &Draft{OfferID: o.ID, Service: o.Service, Date: DemoDate}
		if o.Service == SvcInsurance {
			if err := validTrip(trip, demoToday()); err != nil {
				code, msg = http.StatusBadRequest, err.Error()
				return
			}
			dr.Trip = &trip
		}
		sess.drafts++
		dr.ID = "D-" + strconv.Itoa(1000+sess.drafts)
		st.done[o.ID] = dr
		sess.events["completed"]++
		draft = dr
	})
	if code != 0 {
		fail(w, code, msg)
		return
	}
	writeJSON(w, 200, map[string]any{"draft": draft, "repeat": repeat})
}

func (a *app) hide(w http.ResponseWriter, r *http.Request) { a.setHidden(w, r, true) }

func (a *app) unhide(w http.ResponseWriter, r *http.Request) { a.setHidden(w, r, false) }

func (a *app) setHidden(w http.ResponseWriter, r *http.Request, hide bool) {
	c, ok := a.client(w, r)
	if !ok {
		return
	}
	svc := r.PathValue("service")
	if !services[svc] {
		fail(w, http.StatusBadRequest, "неизвестный сервис")
		return
	}
	var body struct {
		Reason string `json:"reason"`
	}
	if err := readBody(w, r, &body); err != nil {
		fail(w, http.StatusBadRequest, "некорректный запрос")
		return
	}
	a.store.With(sessionID(w, r), c, func(sess *session, st *clientState) {
		if hide {
			st.hidden[svc] = true
			sess.events["hidden"]++
			if body.Reason == "has_policy" {
				sess.events["has_policy"]++
			}
		} else if st.hidden[svc] {
			delete(st.hidden, svc)
			sess.events["unhidden"]++
		}
	})
	writeJSON(w, 200, map[string]bool{"ok": true})
}

func (a *app) parseTrip(w http.ResponseWriter, r *http.Request) {
	var body struct {
		Text string `json:"text"`
	}
	if err := readBody(w, r, &body); err != nil || body.Text == "" {
		fail(w, http.StatusBadRequest, "пустой текст")
		return
	}
	writeJSON(w, 200, ParseTrip(r.Context(), a.gen, body.Text, demoToday()))
}

func (a *app) reset(w http.ResponseWriter, r *http.Request) {
	a.store.Reset(sessionID(w, r))
	writeJSON(w, 200, map[string]bool{"ok": true})
}
