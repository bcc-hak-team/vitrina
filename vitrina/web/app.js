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
  $("card").textContent = `${t("card")} ${h.client.card}`;
  $("bal").textContent = money(412300); // shortcut: fixed demo balance, no account API
  $("offers").innerHTML = h.offers.length ? h.offers.map((o, i) => `
    <article class="offer">
      <h3>${o.service === "travelcard" ? "💳" : "✈️"} ${esc(o.title)}</h3>
      <p>${esc(o.text)}</p>
      <details${$("jury").checked ? " open" : ""}><summary>${t("why")}</summary><ul>${o.why.map(w => `<li>${esc(w)}</li>`).join("")}</ul></details>
      <div class="row">
        <button type="button" class="btn" data-open="${i}">${esc(o.cta)}</button>
        <button type="button" class="link" data-hide="${esc(o.service)}">${t("hide")}</button>
      </div>
    </article>`).join("") : `<div class="empty">${t("empty")}</div>`;
  $("offers").querySelectorAll("[data-open]").forEach(b => b.onclick = () => openOffer(h.offers[b.dataset.open]));
  $("offers").querySelectorAll("[data-hide]").forEach(b => b.onclick = () => hide(b.dataset.hide));

  $("drafts").innerHTML = h.drafts?.length ? `<h2>${t("drafts")}</h2>` + h.drafts.map(d =>
    `<div class="draft"><b>${esc(d.id)}</b> · ${d.service === "travelcard" ? "#TravelCard" : esc(T[st.lang].f_country) + ": " + esc(countryName(d.trip?.country))} — ${d.service === "travelcard" ? esc(t("res_tc")) : esc(t("res_ins"))}</div>`).join("") : "";

  $("tx").innerHTML = h.txns.map(x =>
    `<div><span>${esc(x.merchant)}<small>${esc(x.date)}${x.city ? " · " + esc(x.city) : ""}</small></span><b>−${money(x.amount)}</b></div>`).join("");
  renderDebug();
}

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
  if (matchMedia("(max-width: 760px)").matches) scrollTo(0, 0); // panel is below the phone on mobile
  document.querySelectorAll("#clients button").forEach(b => b.setAttribute("aria-current", b.dataset.id === c.id));
  load();
}

document.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => { st.lang = b.dataset.lang; if (st.client) load(); });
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
