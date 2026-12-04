package main

import (
	"strconv"
	"strings"
)

// Offer copy is deterministic. Kazakh: needs review by a native speaker.

type Card struct {
	ID       string    `json:"id"`
	Service  string    `json:"service"`
	Title    string    `json:"title"`
	Text     string    `json:"text"`
	Why      []string  `json:"why"`
	CTA      string    `json:"cta"`
	Estimate *Estimate `json:"estimate,omitempty"`
}

func itoa(n int) string { return strconv.Itoa(n) }

// money formats 185000 as "185 000".
func money(n int) string {
	s := itoa(n)
	var b strings.Builder
	for i, r := range s {
		if i > 0 && (len(s)-i)%3 == 0 {
			b.WriteByte(' ')
		}
		b.WriteRune(r)
	}
	return b.String()
}

func render(lang string, o Offer) Card {
	kk := lang == "kk"
	c := Card{ID: o.ID, Service: o.Service, Estimate: o.Estimate}
	t := o.Trigger
	switch o.Service {
	case SvcInsurance:
		if kk {
			c.Title = "Туристті сақтандыру"
			c.Text = "Сіз әуе билетін сатып алдыңыз. Сапарға полисті қосымшада рәсімдеуге болады: Сервистер → Сақтандыру → Туристті сақтандыру (серіктес — Sinoasia)."
			c.Why = []string{t.Merchant + ": билет " + itoa(t.Days) + " күн бұрын сатып алынған, BCC қосымшасы арқылы емес", "Бағыт пен күндерді білмейміз — сізден сұраймыз"}
			c.CTA = "Өтінім дайындау"
		} else {
			c.Title = "Страхование туриста"
			c.Text = "Вы купили авиабилет. Полис для поездки можно оформить в приложении: Сервисы → Страхование → Страхование туриста (партнёр — Sinoasia)."
			c.Why = []string{t.Merchant + ": билет куплен " + itoa(t.Days) + " дн. назад, не в приложении BCC", "Куда и когда летите, мы не знаем — спросим у вас"}
			c.CTA = "Подготовить заявку"
		}
	case SvcTravelCard:
		e := o.Estimate
		n := itoa(len(e.Lines))
		if kk {
			c.Title = "#TravelCard: сапарларға кешбэк"
			c.Text = "30 күнде сапарлар мен таксиге " + money(e.Spend) + " ₸ жұмсалды. #TravelCard-пен бұл шамамен " + money(e.Total) + " ₸ кешбэк болар еді (4%, айына ең көбі 50 000 ₸)."
			c.Why = []string{"Соңғы 30 күндегі " + n + " сатып алу: әуе билеттері, қонақүйлер, такси", "Сізде #TravelCard жоқ"}
			c.CTA = "Есепті көру"
		} else {
			c.Title = "#TravelCard: кешбэк на поездки"
			c.Text = "За 30 дней на поездки и такси ушло " + money(e.Spend) + " ₸. С #TravelCard это примерно " + money(e.Total) + " ₸ кешбэка (4%, максимум 50 000 ₸ в месяц)."
			c.Why = []string{n + " покупок за 30 дней: авиабилеты, отели, такси", "У вас нет #TravelCard"}
			c.CTA = "Посмотреть расчёт"
		}
	}
	return c
}

type Country struct {
	Code string `json:"code"`
	RU   string `json:"ru"`
	KK   string `json:"kk"`
}

var countries = []Country{
	{"TR", "Турция", "Түркия"}, {"AE", "ОАЭ", "БАӘ"}, {"GE", "Грузия", "Грузия"},
	{"TH", "Таиланд", "Таиланд"}, {"CN", "Китай", "Қытай"}, {"EG", "Египет", "Мысыр"},
	{"VN", "Вьетнам", "Вьетнам"}, {"KR", "Южная Корея", "Оңтүстік Корея"},
	{"UZ", "Узбекистан", "Өзбекстан"}, {"KG", "Кыргызстан", "Қырғызстан"},
	{"DE", "Германия", "Германия"}, {"IT", "Италия", "Италия"},
	{"FR", "Франция", "Франция"}, {"ES", "Испания", "Испания"},
}

func knownCountry(code string) bool {
	for _, c := range countries {
		if c.Code == code {
			return true
		}
	}
	return false
}
