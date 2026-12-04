package main

import (
	"crypto/rand"
	"encoding/hex"
	"net/http"
	"sync"
)

type Draft struct {
	ID      string `json:"id"`
	OfferID string `json:"offer_id"`
	Service string `json:"service"`
	Trip    *Trip  `json:"trip,omitempty"`
	Date    string `json:"date"`
}

type clientState struct {
	hidden map[string]bool   // service -> hidden for 30 demo days (demo date is fixed: until reset)
	done   map[string]*Draft // offer id -> draft
}

type session struct {
	clients map[string]*clientState
	events  map[string]int // only this demo session
	drafts  int
}

// Store keeps demo sessions in memory under one mutex.
type Store struct {
	mu sync.Mutex
	m  map[string]*session
}

func NewStore() *Store { return &Store{m: map[string]*session{}} }

const maxSessions = 1000

// With runs fn on the session's state for client c, creating it (with seed hides) if needed.
func (s *Store) With(sid string, c Client, fn func(sess *session, st *clientState)) {
	s.mu.Lock()
	defer s.mu.Unlock()
	sess := s.m[sid]
	if sess == nil {
		if len(s.m) >= maxSessions {
			s.m = map[string]*session{} // shortcut: drops all demo sessions at the cap, use LRU if this ever runs beyond a demo
		}
		sess = &session{clients: map[string]*clientState{}, events: map[string]int{}}
		s.m[sid] = sess
	}
	st := sess.clients[c.ID]
	if st == nil {
		st = &clientState{hidden: map[string]bool{}, done: map[string]*Draft{}}
		for _, svc := range c.SeedHidden {
			st.hidden[svc] = true
		}
		sess.clients[c.ID] = st
	}
	fn(sess, st)
}

func (s *Store) Reset(sid string) {
	s.mu.Lock()
	delete(s.m, sid)
	s.mu.Unlock()
}

func (st *clientState) doneSet() map[string]bool {
	m := map[string]bool{}
	for id := range st.done {
		m[id] = true
	}
	return m
}

func copyMap(m map[string]int) map[string]int {
	out := make(map[string]int, len(m))
	for k, v := range m {
		out[k] = v
	}
	return out
}

const cookieName = "vs"

func sessionID(w http.ResponseWriter, r *http.Request) string {
	if c, err := r.Cookie(cookieName); err == nil && len(c.Value) == 32 {
		if _, err := hex.DecodeString(c.Value); err == nil {
			return c.Value
		}
	}
	b := make([]byte, 16)
	rand.Read(b)
	id := hex.EncodeToString(b)
	http.SetCookie(w, &http.Cookie{Name: cookieName, Value: id, Path: "/", HttpOnly: true, SameSite: http.SameSiteLaxMode})
	return id
}
