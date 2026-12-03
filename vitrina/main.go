package main

import (
	"encoding/json"
	"log"
	"net/http"
	"os"
)

func loadClients(path string) (map[string]Client, []Client, error) {
	f, err := os.ReadFile(path)
	if err != nil {
		return nil, nil, err
	}
	var list []Client
	if err := json.Unmarshal(f, &list); err != nil {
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
	w.Header().Set("Access-Control-Allow-Origin", "*") // demo frontend runs on another port
	json.NewEncoder(w).Encode(v)
}

func main() {
	byID, list, err := loadClients("clients.json")
	if err != nil {
		log.Fatal(err)
	}

	mux := http.NewServeMux()
	mux.HandleFunc("GET /clients", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, list)
	})
	mux.HandleFunc("GET /clients/{id}/offers", func(w http.ResponseWriter, r *http.Request) {
		c, ok := byID[r.PathValue("id")]
		if !ok {
			http.Error(w, "client not found", http.StatusNotFound)
			return
		}
		offers := Offers(c)
		for i := range offers {
			offers[i].Text = Text(c.Lang, offers[i])
		}
		writeJSON(w, map[string]any{"client": c.Name, "offers": offers})
	})

	mux.Handle("GET /", http.FileServer(http.Dir("web")))

	addr := ":8080"
	log.Println("vitrina on", addr)
	log.Fatal(http.ListenAndServe(addr, mux))
}
