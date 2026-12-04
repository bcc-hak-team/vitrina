// UI strings. kk: needs review by a native speaker.
const T = {
  ru: {
    hi: "Привет", card: "Карта", for_you: "Для вас", recent: "Последние операции",
    tile_transfer: "Переводы", tile_pay: "Платежи", nav_home: "Главная", nav_cards: "Карты", nav_stats: "Аналитика", nav_chat: "Чат",
    loading: "Подбираем…", why: "Почему я это вижу", hide: "Скрыть",
    empty: "Сейчас нечего предложить — и это нормально: подсказка появится, только когда она к месту.",
    error: "Не удалось загрузить предложения.", retry: "Повторить",
    hidden_toast: "Скрыто на 30 дней", undo: "Вернуть", gone: "Предложение уже недоступно",
    drafts: "Ваши демо-заявки",
    ins_intro: "Опишите поездку своими словами — AI заполнит поля, вы проверите. Или заполните вручную.",
    ins_ph: "Например: летим вдвоём в Стамбул с 20 по 27 декабря",
    trip_label: "Поездка своими словами", fill: "Заполнить", filling: "Разбираем…",
    src_model: "Заполнено AI — проверьте поля перед подтверждением.",
    src_off: "AI не подключён — заполните поля вручную.",
    src_error: "AI сейчас недоступен — заполните поля вручную.",
    dropped: "AI не смог надёжно определить: ",
    f_country: "Страна", f_start: "Вылет", f_end: "Возвращение", f_trav: "Сколько человек", choose: "— выберите —",
    confirm_ins: "Подготовить демо-заявку", has_policy: "У меня уже есть полис",
    ins_note: "Это черновик заявки в демо. Тариф и условия покажет страховая на следующем шаге.",
    res_title: "Демо-черновик ", res_ins: "Полис не оформлен и не оплачен. Чтобы оформить его по-настоящему: Сервисы → Страхование → Страхование туриста.",
    tc_intro: "Расчёт по вашим покупкам за 30 дней, которые прошли не через приложение BCC:",
    tc_total: "≈ кешбэк", tc_spend: "Итого покупок",
    tc_note: "Оценка снизу: 4% на каждую покупку. 7% по Казахстану и 1,5% на остальное не считаем. Максимум 50 000 ₸ в месяц. Платежи внутри приложения кешбэк не дают.",
    tc_capped: "Упёрлись в лимит 50 000 ₸.",
    tc_link: "Условия карты на bcc.kz", tc_apply: "Оформить демо-заявку",
    tc_confirm: "Подтвердите: сохраняем демо-заявку на #TravelCard. Карта не выпускается.",
    yes: "Подтвердить", back: "Назад",
    res_tc: "Карта не выпущена. Чтобы открыть её по-настоящему: Новый счёт или продукт → Открыть карту → #TravelCard.",
    done: "Готово", repeat: "Эта заявка уже была сохранена — новая не создана.",
    err_form: "Проверьте поля: ", net: "Сеть недоступна, попробуйте ещё раз.",
    tag_tc: "Карты", tag_ins: "Страхование", tile_travel_sub: "Билеты, отели, полис",
    bal_sub: "Доступно на всех счетах", acc_dep: "Депозит", recap_bubble: "Итоги 2026", st_cashback: "Кешбэк", st_deposit: "Депозиты",
    nav_pay: "Платежи", nav_profile: "Профиль",
    r_title: "Ваш 2026 с BCC", r1_k: "Ваш год в цифрах", r1_ops: "операций по карте", r1_spend: "на сумму",
    r2_k: "Больше всего вы тратили на", r2_of: "всех трат",
    r3_k: "Любимое место", r3_visits: "{n} раз за год",
    r4_k: "Путешествия", r4_flights: "перелётов", r4_bcc: "{n} покупок в поездках — через приложение BCC 💚", r4_taxi: "И ещё {n} поездок на такси",
    r5_k: "Кешбэк за поездки", r5_missed: "С #TravelCard за эти поездки вернулось бы", r5_earned: "По условиям #TravelCard за поездки это",
    r5_note: "Оценка снизу: 4% от билетов, отелей и такси вне приложения BCC, не больше 50 000 ₸ в месяц.",
    r5_note_earned: " Если оплачивали картой #TravelCard.",
    r6_k: "В 2027 году", r6_offer: "Подсказка к вашим следующим планам:", r6_none: "Спасибо, что были с нами. Подсказка появится, только когда она к месту.",
    r_share: "Поделиться", r_copied: "Скопировано — без сумм и мест", r_share_head: "Мой 2026 с BCC 💚", r_cities: "городов",
    cat_taxi: "Такси", cat_travel: "Путешествия", cat_groceries: "Продукты", cat_cafe: "Кафе и рестораны", cat_fuel: "Топливо",
    cat_utilities: "Коммуналка", cat_fun: "Кино и развлечения", cat_shopping: "Маркетплейсы", cat_other: "Другое",
    k_airline: "авиабилет", k_hotel: "отель", k_taxi: "такси", k_car_rental: "аренда авто", k_tour: "тур",
  },
  kk: {
    hi: "Сәлем", card: "Карта", for_you: "Сізге", recent: "Соңғы операциялар",
    tile_transfer: "Аударымдар", tile_pay: "Төлемдер", nav_home: "Басты", nav_cards: "Карталар", nav_stats: "Талдау", nav_chat: "Чат",
    loading: "Іріктеп жатырмыз…", why: "Неге мұны көріп тұрмын", hide: "Жасыру",
    empty: "Қазір ұсынатын ештеңе жоқ — бұл қалыпты: кеңес орынды болғанда ғана шығады.",
    error: "Ұсыныстарды жүктеу мүмкін болмады.", retry: "Қайталау",
    hidden_toast: "30 күнге жасырылды", undo: "Қайтару", gone: "Ұсыныс енді қолжетімсіз",
    drafts: "Сіздің демо-өтінімдеріңіз",
    ins_intro: "Сапарды өз сөзіңізбен сипаттаңыз — AI өрістерді толтырады, сіз тексересіз. Немесе қолмен толтырыңыз.",
    ins_ph: "Мысалы: 20–27 желтоқсан аралығында екеуміз Стамбұлға ұшамыз",
    trip_label: "Сапар өз сөзіңізбен", fill: "Толтыру", filling: "Талдап жатырмыз…",
    src_model: "AI толтырды — растау алдында тексеріңіз.",
    src_off: "AI қосылмаған — өрістерді қолмен толтырыңыз.",
    src_error: "AI қазір қолжетімсіз — өрістерді қолмен толтырыңыз.",
    dropped: "AI сенімді анықтай алмады: ",
    f_country: "Ел", f_start: "Ұшу", f_end: "Оралу", f_trav: "Неше адам", choose: "— таңдаңыз —",
    confirm_ins: "Демо-өтінім дайындау", has_policy: "Менде полис бар",
    ins_note: "Бұл демодағы өтінім жобасы. Тариф пен шарттарды келесі қадамда сақтандыру компаниясы көрсетеді.",
    res_title: "Демо-жоба ", res_ins: "Полис рәсімделмеді және төленбеді. Шынымен рәсімдеу үшін: Сервистер → Сақтандыру → Туристті сақтандыру.",
    tc_intro: "BCC қосымшасынан тыс өткен соңғы 30 күндегі сатып алуларыңыз бойынша есеп:",
    tc_total: "≈ кешбэк", tc_spend: "Барлық сатып алу",
    tc_note: "Төменгі баға: әр сатып алуға 4%. Қазақстан бойынша 7% және қалғанына 1,5% есептелмейді. Айына ең көбі 50 000 ₸. Қосымша ішіндегі төлемдерге кешбэк жоқ.",
    tc_capped: "50 000 ₸ шегіне жеттік.",
    tc_link: "Карта шарттары bcc.kz сайтында", tc_apply: "Демо-өтінім рәсімдеу",
    tc_confirm: "Растаңыз: #TravelCard демо-өтінімін сақтаймыз. Карта шығарылмайды.",
    yes: "Растау", back: "Артқа",
    res_tc: "Карта шығарылмады. Шынымен ашу үшін: Жаңа шот немесе өнім → Карта ашу → #TravelCard.",
    done: "Дайын", repeat: "Бұл өтінім бұрын сақталған — жаңасы жасалмады.",
    err_form: "Өрістерді тексеріңіз: ", net: "Желі қолжетімсіз, қайталап көріңіз.",
    tag_tc: "Карталар", tag_ins: "Сақтандыру", tile_travel_sub: "Билет, қонақүй, полис",
    bal_sub: "Барлық шоттарда қолжетімді", acc_dep: "Депозит", recap_bubble: "2026 қорытындысы", st_cashback: "Кешбэк", st_deposit: "Депозиттер",
    nav_pay: "Төлемдер", nav_profile: "Профиль",
    r_title: "Сіздің 2026 жылыңыз BCC-мен", r1_k: "Жылыңыз сандармен", r1_ops: "карта бойынша операция", r1_spend: "жалпы сомасы",
    r2_k: "Ең көп жұмсағаныңыз", r2_of: "барлық шығынның",
    r3_k: "Сүйікті орын", r3_visits: "жылына {n} рет",
    r4_k: "Саяхаттар", r4_flights: "ұшу", r4_bcc: "Сапардағы {n} сатып алу — BCC қосымшасы арқылы 💚", r4_taxi: "Тағы {n} рет такси",
    r5_k: "Сапарлар үшін кешбэк", r5_missed: "#TravelCard-пен осы сапарлардан қайтатын еді", r5_earned: "#TravelCard шарттары бойынша сапарларға бұл",
    r5_note: "Төменгі баға: BCC қосымшасынан тыс билет, қонақүй және такси сомасының 4%, айына 50 000 ₸-ден аспайды.",
    r5_note_earned: " Егер #TravelCard картасымен төлесеңіз.",
    r6_k: "2027 жылы", r6_offer: "Келесі жоспарларыңызға кеңес:", r6_none: "Бізбен болғаныңызға рахмет. Кеңес орынды болғанда ғана шығады.",
    r_share: "Бөлісу", r_copied: "Көшірілді — сомасыз және орынсыз", r_share_head: "Менің 2026 жылым BCC-мен 💚", r_cities: "қала",
    cat_taxi: "Такси", cat_travel: "Саяхат", cat_groceries: "Азық-түлік", cat_cafe: "Кафе мен мейрамхана", cat_fuel: "Жанармай",
    cat_utilities: "Коммуналдық", cat_fun: "Кино мен ойын-сауық", cat_shopping: "Маркетплейстер", cat_other: "Басқа",
    k_airline: "әуе билеті", k_hotel: "қонақүй", k_taxi: "такси", k_car_rental: "көлік жалдау", k_tour: "тур",
  },
};
const TC_URL = "https://www.bcc.kz/personal/cards/travelcard/";

const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = n => Number(n).toLocaleString("ru-RU").replace(/ /g, " ") + " ₸";

const st = { clients: [], countries: [], client: null, lang: "ru", home: null, model: "off" };
const t = k => T[st.lang][k] ?? T.ru[k] ?? k;

async function api(method, path, body) {
  const r = await fetch(path, { method, headers: body ? { "Content-Type": "application/json" } : {}, body: body ? JSON.stringify(body) : undefined });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(data.error || r.statusText), { status: r.status });
  return data;
}

function applyStatic() {
  document.documentElement.lang = st.lang;
  document.querySelectorAll("[data-t]").forEach(el => el.textContent = t(el.dataset.t));
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === st.lang));
}

// ---------- home ----------
async function load() {
  applyStatic();
  const c = st.client;
  $("hi").textContent = `${t("hi")}, ${c.name}`;
  $("offers").innerHTML = `<div class="loading">${t("loading")}</div>`;
  try {
    st.home = await api("GET", `/api/clients/${c.id}/home?lang=${st.lang}`);
  } catch (e) {
    st.home = null;
    $("offers").innerHTML = `<div class="error">${t("error")}<br><button type="button" class="btn" id="retry">${t("retry")}</button></div>`;
    $("retry").onclick = load;
    renderDebug();
    return;
  }
  renderHome();
}


function renderHome() {
  const h = st.home;
  $("card").textContent = h.client.card;
  // shortcut: fixed demo balances, no account API; total = card + deposit
  $("bal").textContent = money(412300);
  $("accCard").textContent = money(312300);
  $("accDep").textContent = money(100000);
  $("avatar").textContent = h.client.name?.[0] || "B";
  $("offers").innerHTML = h.offers.length ? h.offers.map((o, i) => `
    <article class="offer">
      <div class="offer-head"><span class="offer-ico${o.service === "travelcard" ? " tc" : ""}" aria-hidden="true">${icon(o.service === "travelcard" ? "card" : "shield")}</span>
        <div><h3>${esc(o.title)}</h3><span class="tag">BCC · ${t(o.service === "travelcard" ? "tag_tc" : "tag_ins")}</span></div></div>
      <p>${esc(o.text)}</p>
      <details><summary>${t("why")}</summary><ul>${o.why.map(w => `<li>${esc(w)}</li>`).join("")}</ul></details>
      <div class="row">
        <button type="button" class="btn" data-open="${i}">${esc(o.cta)}</button>
        <button type="button" class="link" data-hide="${esc(o.service)}">${t("hide")}</button>
      </div>
    </article>`).join("") : `<div class="empty">${t("empty")}</div>`;
  $("offers").querySelectorAll("[data-open]").forEach(b => b.onclick = () => openOffer(h.offers[b.dataset.open]));
  $("offers").querySelectorAll("[data-hide]").forEach(b => b.onclick = () => hide(b.dataset.hide));

  $("drafts").innerHTML = h.drafts?.length ? `<h2>${t("drafts")}</h2>` + h.drafts.map(d =>
    `<div class="draft"><b>${esc(d.id)}</b> · ${d.service === "travelcard" ? "#TravelCard" : esc(T[st.lang].f_country) + ": " + esc(countryName(d.trip?.country))} — ${d.service === "travelcard" ? esc(t("res_tc")) : esc(t("res_ins"))}</div>`).join("") : "";

  let day = "";
  $("tx").innerHTML = h.txns.map(x => {
    const head = x.date !== day ? `<div class="day">${esc(fmtDay(day = x.date))}</div>` : "";
    return head + `<div class="op"><i class="cat" aria-hidden="true">${txIcon(x.mcc)}</i><span>${esc(x.merchant)}<small>${x.city ? esc(x.city) : "Online"}</small></span><b>−${money(x.amount)}</b></div>`;
  }).join("");
  renderDebug();
}

const fmtDay = d => new Date(d + "T00:00:00").toLocaleDateString(st.lang === "kk" ? "kk-KZ" : "ru-RU", { day: "numeric", month: "long" });
// line icons, one style; categories for money logic live in Go
const ICO = {
  plane: "M2 16l20-6-20-6 4 6zM6 10h8", hotel: "M3 20V6h10v14M13 10h8v10M7 10h2M7 14h2M3 20h18",
  taxi: "M5 17h14v-5l-2-5H7l-2 5zM5 12h14M7 17v2M17 17v2", cart: "M3 4h2l2 11h11l2-8H6M9 20h.01M17 20h.01",
  cup: "M5 8h11v5a5 5 0 0 1-10 0zM16 9h2a2 2 0 0 1 0 4h-2M8 3v2M11 3v2", fuel: "M4 20V5h9v15M3 20h11M13 9l4 3v6a1.5 1.5 0 0 0 3 0V9l-3-3M6 9h5",
  bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11v2h6v-2a6 6 0 0 0-3-11z", box: "M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10",
  film: "M4 4h16v16H4zM8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4", card: "M3 6h18v12H3zM3 10h18M7 15h3",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4", bag: "M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2",
  swap: "M4 8h14l-3-3M20 16H6l3 3", receipt: "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6",
  pct: "M19 5L5 19M7 9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM17 19.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z", deposit: "M3 10l9-6 9 6M5 10v8M19 10v8M9 10v8M15 10v8M3 20h18",
};
const icon = k => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[k]}"/></svg>`;
function txIcon(mcc) {
  if (mcc === 4511 || mcc >= 3000 && mcc <= 3302) return icon("plane");
  if (mcc === 7011 || mcc >= 3501 && mcc <= 3999) return icon("hotel");
  return icon({ 4121: "taxi", 5411: "cart", 5812: "cup", 5814: "cup", 5541: "fuel", 5542: "fuel", 4900: "bulb", 5964: "box", 7832: "film" }[mcc] || "card");
}
document.querySelectorAll("[data-ico]").forEach(e => { e.innerHTML = icon(e.dataset.ico); });

function countryName(code) {
  const c = st.countries.find(c => c.code === code);
  return c ? c[st.lang] : code || "—";
}

let toastTimer;
function toast(msg, undo) {
  const el = $("toast");
  el.innerHTML = `<span>${esc(msg)}</span>` + (undo ? `<button type="button">${t("undo")}</button>` : "");
  el.hidden = false;
  if (undo) el.querySelector("button").onclick = () => { el.hidden = true; undo(); };
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.hidden = true, 6000);
}

async function hide(service, reason) {
  try {
    await api("POST", `/api/clients/${st.client.id}/hide/${service}`, reason ? { reason } : undefined);
    toast(t("hidden_toast"), () => unhide(service));
  } catch { toast(t("net")); }
  load();
}

async function unhide(service) {
  try { await api("POST", `/api/clients/${st.client.id}/unhide/${service}`); } catch { toast(t("net")); }
  load();
}

// ---------- sheet ----------
const sheet = $("sheet");
sheet.addEventListener("click", e => { if (e.target === sheet || e.target.closest("[data-close]")) sheet.close(); });
sheet.addEventListener("close", load);

async function openOffer(o) {
  try {
    await api("POST", `/api/clients/${st.client.id}/offers/${o.id}/open`);
  } catch (e) {
    toast(e.status === 409 ? t("gone") : t("net"));
    if (e.status === 409) load();
    return;
  }
  $("sheetTitle").textContent = o.title;
  (o.service === "travelcard" ? travelCardView : insuranceView)(o);
  sheet.showModal();
}

function insuranceView(o) {
  const today = st.home.debug.demo_date;
  const opts = st.countries.map(c => `<option value="${c.code}">${esc(c[st.lang])}</option>`).join("");
  $("sheetBody").innerHTML = `
    <p>${t("ins_intro")}</p>
    <label for="tripText">${t("trip_label")}</label>
    <textarea id="tripText" maxlength="300" placeholder="${esc(t("ins_ph"))}"></textarea>
    <button type="button" class="btn light" id="fill">${t("fill")}</button>
    <div id="src" class="src" hidden></div>
    <form id="tripForm" novalidate>
      <label for="country">${t("f_country")}</label>
      <select id="country" required><option value="">${t("choose")}</option>${opts}</select>
      <div class="grid">
        <div><label for="start">${t("f_start")}</label><input type="date" id="start" min="${today}" required></div>
        <div><label for="end">${t("f_end")}</label><input type="date" id="end" min="${today}" required></div>
      </div>
      <label for="trav">${t("f_trav")}</label>
      <input type="number" id="trav" min="1" max="9" value="1" required>
      <p class="hint" style="margin-top:10px">${t("ins_note")}</p>
      <div id="formErr" class="formerr" role="alert"></div>
      <div class="actions-row">
        <button type="submit" class="btn">${t("confirm_ins")}</button>
        <button type="button" class="link" id="hasPolicy">${t("has_policy")}</button>
      </div>
    </form>`;

  $("fill").onclick = async () => {
    const text = $("tripText").value.trim();
    if (!text) { $("tripText").focus(); return; }
    const b = $("fill"); b.disabled = true; b.textContent = t("filling");
    let r;
    try { r = await api("POST", "/api/parse-trip", { text }); } catch { r = { source: "error" }; }
    b.disabled = false; b.textContent = t("fill");
    const src = $("src");
    src.hidden = false;
    src.className = "src " + r.source;
    src.textContent = t("src_" + r.source) + (r.dropped?.length ? " " + t("dropped") + r.dropped.map(f => t({ country: "f_country", start: "f_start", end: "f_end", travellers: "f_trav" }[f])).join(", ") : "");
    if (r.source === "model") {
      const tr = r.trip || {};
      if (tr.country) $("country").value = tr.country;
      if (tr.start) $("start").value = tr.start;
      if (tr.end) $("end").value = tr.end;
      if (tr.travellers) $("trav").value = tr.travellers;
    }
    $("country").focus();
  };

  $("hasPolicy").onclick = () => { sheet.close(); hide("travel_insurance", "has_policy"); };

  $("tripForm").oninput = () => { $("formErr").textContent = ""; };
  $("tripForm").onsubmit = async e => {
    e.preventDefault();
    const trip = { country: $("country").value, start: $("start").value, end: $("end").value, travellers: Number($("trav").value) };
    const bad = [];
    if (!trip.country) bad.push(t("f_country"));
    if (!trip.start || trip.start < today) bad.push(t("f_start"));
    if (!trip.end || trip.end < trip.start) bad.push(t("f_end"));
    if (!(trip.travellers >= 1 && trip.travellers <= 9)) bad.push(t("f_trav"));
    if (bad.length) { $("formErr").textContent = t("err_form") + bad.join(", "); return; }
    await complete(o, trip, e.submitter);
  };
}

function travelCardView(o) {
  const e = o.estimate;
  $("sheetBody").innerHTML = `
    <p>${t("tc_intro")}</p>
    <table>
      <tbody>${e.lines.map(l => `<tr><td>${esc(l.merchant)} · ${esc(t("k_" + l.kind))}<br><span class="hint">${money(l.amount)}</span></td><td>+${money(l.cashback)}</td></tr>`).join("")}</tbody>
      <tfoot><tr><td>${t("tc_spend")}: ${money(e.spend)}</td><td>${t("tc_total")} ${money(e.total)}</td></tr></tfoot>
    </table>
    ${e.capped ? `<p class="hint">${t("tc_capped")}</p>` : ""}
    <p class="hint">${t("tc_note")}</p>
    <p><a href="${TC_URL}" target="_blank" rel="noopener">${t("tc_link")} ↗</a></p>
    <div id="formErr" class="formerr" role="alert"></div>
    <div class="actions-row" id="tcActions"><button type="button" class="btn" id="tcApply">${t("tc_apply")}</button></div>`;
  $("tcApply").onclick = () => {
    $("tcActions").innerHTML = `<p>${t("tc_confirm")}</p>
      <button type="button" class="btn" id="tcYes">${t("yes")}</button>
      <button type="button" class="btn light" id="tcBack">${t("back")}</button>`;
    $("tcYes").focus();
    $("tcYes").onclick = ev => complete(o, undefined, ev.currentTarget);
    $("tcBack").onclick = () => travelCardView(o);
  };
}

async function complete(o, trip, btn) {
  btn.disabled = true;
  let r;
  try {
    r = await api("POST", `/api/clients/${st.client.id}/offers/${o.id}/complete`, trip);
  } catch (e) {
    btn.disabled = false;
    $("formErr").textContent = e.status === 400 ? t("err_form") + e.message : e.status === 409 ? t("gone") : t("net");
    return;
  }
  const d = r.draft;
  $("sheetBody").innerHTML = `
    <div class="result" role="status"><b>${t("res_title")}${esc(d.id)}</b>
      ${d.trip ? `<p>${esc(countryName(d.trip.country))} · ${esc(d.trip.start)} — ${esc(d.trip.end)} · ${d.trip.travellers} 👤</p>` : ""}
      <p>${o.service === "travelcard" ? t("res_tc") : t("res_ins")}</p>
      ${r.repeat ? `<p class="hint">${t("repeat")}</p>` : ""}</div>
    <div class="actions-row"><button type="button" class="btn" data-close>${t("done")}</button></div>`;
  $("sheetBody").querySelector("[data-close]").focus();
}

// ---------- recap stories ----------
// Numbers come from /recap (Go code). Captions are templates, no model involved.
const CAT_EMOJI = { taxi: "🚕", travel: "✈️", groceries: "🛒", cafe: "☕", fuel: "⛽", utilities: "💡", fun: "🎬", shopping: "📦", other: "💳" };
const DUR = 5000;
const story = $("story");
const rs = { slides: [], i: 0, timer: 0, left: DUR, since: 0, data: null, held: false };
const fill = (k, n) => t(k).replace("{n}", n);
const noMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function shareText(r) {
  const top = r.cats[0];
  return [t("r_share_head"),
    top && `${CAT_EMOJI[top.key]} ${t("cat_" + top.key)} — ${top.pct}%`,
    r.flights && `🛫 ${r.flights} ${t("r4_flights")}`,
    r.cities.length && `🏙️ ${r.cities.length} ${t("r_cities")}`,
    "#BCC2026"].filter(Boolean).join("\n");
}

function buildSlides(r) {
  const out = [];
  out.push(`<div class="kicker">${t("r1_k")}</div><div class="big">${r.ops}</div><p>${t("r1_ops")}</p>
    <div class="mid">${money(r.spend)}</div><p>${t("r1_spend")}</p>`);
  const top = r.cats[0];
  if (top) out.push(`<div class="kicker">${t("r2_k")}</div><div class="emoji">${CAT_EMOJI[top.key]}</div>
    <div class="mid">${esc(t("cat_" + top.key))}</div><p><b>${top.pct}%</b> ${t("r2_of")}</p>
    <div class="cbars">${r.cats.slice(0, 3).map(c => `<div><span>${CAT_EMOJI[c.key]} ${esc(t("cat_" + c.key))}<b>${c.pct}%</b></span><u><i style="width:${c.pct}%"></i></u></div>`).join("")}</div>`);
  if (r.fav) out.push(`<div class="kicker">${t("r3_k")}</div><div class="emoji">📍</div><div class="mid">${esc(r.fav)}</div><p>${fill("r3_visits", r.fav_visits)}</p>`);
  if (r.flights) out.push(`<div class="kicker">${t("r4_k")}</div><div class="big">${r.flights}</div><p>${t("r4_flights")}</p>
    ${r.cities.length ? `<div class="chips">${r.cities.map(c => `<span>${esc(c)}</span>`).join("")}</div>` : ""}
    ${r.via_bcc ? `<p>${fill("r4_bcc", r.via_bcc)}</p>` : ""}${r.taxi_rides ? `<p class="note">${fill("r4_taxi", r.taxi_rides)}</p>` : ""}`);
  if (r.hook) out.push(`<div class="kicker">${t("r5_k")}</div><div class="emoji">💳</div><p>${t(r.hook === "earned" ? "r5_earned" : "r5_missed")}</p>
    <div class="big">≈ ${money(r.hook_amount)}</div><p class="note">${t("r5_note")}${r.hook === "earned" ? t("r5_note_earned") : ""}</p>`);
  const o = st.home?.offers[0];
  out.push(`<div class="kicker">${t("r6_k")}</div>
    ${o ? `<p>${t("r6_offer")}</p><div class="mid">${esc(o.title)}</div><button type="button" class="btn" id="recapCta">${esc(o.cta)}</button>`
        : `<div class="emoji">🌿</div><p>${t("r6_none")}</p>`}
    <div class="share-card" id="shareCard">${esc(shareText(r))}</div>
    <button type="button" class="btn light" id="recapShare">${t("r_share")}</button>`);
  return out;
}

function showSlide(i) {
  clearTimeout(rs.timer);
  rs.i = Math.max(0, Math.min(i, rs.slides.length - 1));
  story.className = "story s" + (rs.i % 6);
  $("bars").innerHTML = rs.slides.map((_, k) => `<span class="${k < rs.i ? "done" : k === rs.i ? "cur" : ""}"><i></i></span>`).join("");
  $("slide").innerHTML = rs.slides[rs.i];
  $("slide").style.animation = "none"; void $("slide").offsetWidth; $("slide").style.animation = "";
  const cta = $("recapCta");
  if (cta) cta.onclick = () => { const o = st.home.offers[0]; closeRecap(); openOffer(o); };
  const sh = $("recapShare");
  if (sh) sh.onclick = async () => {
    const text = shareText(rs.data);
    try { if (navigator.share) await navigator.share({ text }); else { await navigator.clipboard.writeText(text); toast(t("r_copied")); } }
    catch { /* user cancelled share */ }
  };
  rs.left = DUR;
  if (rs.i === rs.slides.length - 1 || noMotion()) { $("bars").querySelector(".cur").classList.add("done"); return; }
  run();
}

function run() { rs.since = Date.now(); rs.timer = setTimeout(() => showSlide(rs.i + 1), rs.left); story.classList.remove("paused"); }
function pause() {
  if (story.classList.contains("paused") || rs.i === rs.slides.length - 1) return;
  clearTimeout(rs.timer); rs.left -= Date.now() - rs.since; story.classList.add("paused");
}
function resume() { if (story.classList.contains("paused")) run(); }

async function openRecap() {
  let r;
  try { r = await api("GET", `/api/clients/${st.client.id}/recap`); } catch { toast(t("net")); return; }
  rs.data = r; rs.slides = buildSlides(r);
  $("storyTitle").textContent = t("r_title");
  story.hidden = false;
  $("storyClose").focus();
  showSlide(0);
}

function closeRecap() {
  clearTimeout(rs.timer);
  story.hidden = true;
  $("recapBtn").focus();
}

$("recapBtn").onclick = openRecap;
$("storyClose").onclick = closeRecap;
// hold to pause; a long press must not also flip the slide
let downAt = 0;
for (const [id, step] of [["storyPrev", -1], ["storyNext", 1]]) {
  const b = $(id);
  b.onpointerdown = () => { downAt = Date.now(); pause(); };
  b.onpointerup = b.onpointerleave = () => resume();
  b.onclick = () => { if (Date.now() - downAt < 350 || !downAt) showSlide(rs.i + step); downAt = 0; };
}
document.addEventListener("keydown", e => {
  if (story.hidden) return;
  if (e.key === "Escape") closeRecap();
  else if (e.key === "ArrowRight") showSlide(rs.i + 1);
  else if (e.key === "ArrowLeft") showSlide(rs.i - 1);
  else if (e.key === " " && e.target === document.body) { e.preventDefault(); story.classList.contains("paused") ? resume() : pause(); }
});

// ---------- jury panel ----------
const SVC = { travel_insurance: "Страховка туриста", travelcard: "#TravelCard", auto_insurance: "Автострахование", entertainment: "Развлечения", mall: "BCC Mall" };

function renderDebug() {
  const el = $("debug");
  if (!$("jury").checked) { el.innerHTML = ""; return; }
  const h = st.home;
  if (!h) { el.innerHTML = `<p class="note">API недоступен — данных нет.</p>`; return; }
  const d = h.debug;
  const ev = d.events || {};
  el.innerHTML = `
    <h4>Как решили</h4>
    <ul>
      <li>Окно: ${d.window_days} дней до ${esc(d.demo_date)}</li>
      <li>Модель: ${d.model === "off" ? "не подключена — всё работает на правилах" : esc(d.model)}</li>
    </ul>
    <h4>Сигналы (${d.signals?.length || 0})</h4>
    <ul>${(d.signals || []).map(s => `<li class="ok">${esc(s.merchant)} · ${esc(s.kind)} · ${s.days} дн. назад · ${money(s.amount)}</li>`).join("") || "<li>нет</li>"}</ul>
    <h4>Показано</h4>
    <ul>${h.offers.map(o => `<li class="ok">${esc(SVC[o.service] || o.service)}</li>`).join("") || "<li>ничего</li>"}</ul>
    <h4>Не показано и почему</h4>
    <ul>${(d.rejected || []).map(r => `<li class="no">${esc(SVC[r.service] || r.service)}: ${esc(r.reason)}${r.hidden ? ` <button type="button" data-unhide="${esc(r.service)}">вернуть</button>` : ""}</li>`).join("") || "<li>—</li>"}</ul>
    <h4>Исключённые операции</h4>
    <ul>${(d.excluded || []).map(x => `<li>${esc(x.txn_id)}: ${esc(x.reason)}</li>`).join("") || "<li>нет</li>"}</ul>
    <h4>События этой демо-сессии</h4>
    <ul><li>показы ${ev.shown || 0} · открыли ${ev.opened || 0} · заявки ${ev.completed || 0} · скрыли ${ev.hidden || 0} (есть полис ${ev.has_policy || 0}) · вернули ${ev.unhidden || 0} · повторные ${ev.repeat_confirm || 0}</li></ul>
    <p class="note">Счётчики только этой сессии браузера, не реальная статистика.</p>`;
  el.querySelectorAll("[data-unhide]").forEach(b => b.onclick = () => unhide(b.dataset.unhide));
}

function selectClient(c) {
  st.client = c;
  st.lang = c.lang;
  if (!story.hidden) closeRecap();
  if (matchMedia("(max-width: 760px)").matches) scrollTo(0, 0); // panel is below the phone on mobile
  document.querySelectorAll("#clients button").forEach(b => b.setAttribute("aria-current", b.dataset.id === c.id));
  load();
}

document.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => { st.lang = b.dataset.lang; if (st.client) load(); });
$("panelToggle").onclick = () => {
  const off = document.body.classList.toggle("demo");
  $("panelToggle").setAttribute("aria-expanded", !off);
  $("panelToggle").textContent = off ? "Панель жюри ⟩" : "⟨ Скрыть панель";
};
$("jury").onchange = () => st.home && renderHome();
$("reset").onclick = async () => { try { await api("POST", "/api/reset"); } catch { toast(t("net")); } load(); };

(async function init() {
  try {
    const r = await api("GET", "/api/clients");
    st.clients = r.clients; st.countries = r.countries; st.model = r.model;
    $("demoDate").textContent = r.demo_date;
    $("clients").innerHTML = r.clients.map(c =>
      `<button type="button" data-id="${esc(c.id)}">${esc(c.name)} · ${c.lang === "kk" ? "қазақша" : "русский"}<small>${esc(c.note)}</small></button>`).join("");
    document.querySelectorAll("#clients button").forEach(b => b.onclick = () => selectClient(st.clients.find(c => c.id === b.dataset.id)));
    selectClient(st.clients[0]);
  } catch {
    $("clients").innerHTML = `<p class="note">Сервер недоступен. Запустите: cd vitrina && go run .</p>`;
  }
})();
