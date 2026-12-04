"use strict";
const copy = {
  ru: {
    prototype: "Концепт SuperApp · демо",
    scenarios: "Демонстрация",
    choose: "Выберите сценарий",
    synthetic: "Синтетические профили",
    reset: "↻ Начать сценарий заново",
    yourBank: "Ваш повседневный банк",
    account: "Доступно на карте",
    forYou: "В подходящий момент",
    history: "Последние операции",
    recent: "Ноябрь — декабрь",
    privacy: "Демонстрационные данные. Реальные счета не подключены.",
    behind: "Как это работает",
    decision: "Почему эта подсказка",
    session: "Этот сценарий · текущая сессия",
    engineHelp:
      "Модель получает только признаки поездки и коды пунктов. Правила проверяют ответ.",
    limitations:
      "Черновик сохраняется в памяти сервера на время демосессии. Это не оформление полиса и не расчёт стоимости.",
    travel: "Поездка",
    greeting: "Привет, ",
    demoDate: "Дата демо: ",
    persona: [
      "Купила авиабилет",
      "Повседневные расходы",
      "Онлайн-покупки",
      "Сапарға дайындық",
      "Уже использует BCC Travel",
    ],
    signal: "Есть повод уточнить",
    momentTitle: "Билет куплен.<br>Что ещё взять с собой?",
    momentText:
      "Если покупка авиабилета — для вашей поездки, соберём короткий план подготовки.",
    start: "Подготовиться к поездке",
    later: "Не сейчас",
    why: "Почему я это вижу?",
    whyText:
      "Недавняя покупка у авиакомпании. Мы не знаем, для кого билет и куда вы летите. Поэтому сначала уточним планы.",
    noTitle: "Всё спокойно",
    noText:
      "Сейчас нет подходящего повода для подсказки. Повседневные покупки не превращаем в рекламу.",
    hiddenTitle: "Подсказка скрыта",
    hiddenText: "Больше не покажем её в этой демосессии. Хорошей поездки!",
    savedTitle: "План поездки готов",
    savedText: "Черновик заявки сохранён. Можно вернуться и проверить детали.",
    view: "Посмотреть черновик",
    fact: "Сигнал из операции",
    factText:
      "Покупка у авиакомпании за последние 14 дней. Направление не определяем.",
    unknown: "Сначала спрашиваем",
    unknownText:
      "Билет может быть для другого человека. Наличие страховки нам неизвестно.",
    action: "Одно полезное действие",
    actionText:
      "Чек-лист подготовки и черновик заявки. Без выдуманных тарифов и автоматической покупки.",
    noFact: "Нет подходящего сигнала",
    noFactText:
      "В выбранном окне нет внешней покупки авиабилета. Оставляем витрину пустой.",
    stopped: "Учитываем выбор",
    stoppedText:
      "После скрытия или подготовки черновика предложение повторно не показываем.",
    shown: "Подсказка показана",
    opened: "План открыт",
    prepared: "Черновик подготовлен",
    local: "Локальные правила",
    ai: "Ollama · ответ проверен",
    kkNote: "",
    error:
      "Не удалось выполнить действие. Проверьте подключение и попробуйте ещё раз.",
    close: "Закрыть",
    step: "Шаг",
    contextTitle: "Какая поездка у вас в планах?",
    contextIntro: "Отметьте, что важно. Личные данные не нужны.",
    family: "Еду с детьми",
    familyHint: "Добавим проверку документов ребёнка.",
    sport: "Планирую активный отдых",
    sportHint: "Напомним проверить покрытие для выбранных занятий.",
    insured: "Страховка уже есть",
    insuredHint: "Предложим проверить действующий полис.",
    getPlan: "Собрать мой план",
    loading: "Готовим план…",
    planTitle: "Перед поездкой",
    planIntro:
      "Короткий список с учётом ваших ответов. Отметьте, что уже готово.",
    insuranceCTA: "Подготовить заявку на страховку",
    done: "Готово",
    back: "Назад",
    detailsTitle: "Детали поездки",
    detailsIntro:
      "Эти данные нужны для черновика. Условия и стоимость уточняются при оформлении.",
    country: "Куда едете?",
    selectCountry: "Выберите страну",
    startDate: "Дата начала",
    endDate: "Дата окончания",
    travelers: "Путешественники",
    next: "Проверить данные",
    reviewTitle: "Всё верно?",
    reviewIntro: "Проверьте детали перед сохранением черновика.",
    dates: "Период поездки",
    people: "Человек",
    consent: "Подтверждаю детали поездки",
    demoNotice:
      "Демо: деньги не списываются, полис не выпускается. Черновик не отправляется в банк или страховую компанию.",
    save: "Сохранить черновик",
    saving: "Сохраняем…",
    successTitle: "К поездке на шаг ближе",
    successIntro:
      "Черновик готов. Для покупки полиса потребуется подключение к сервису страхования BCC.",
    download: "Скачать черновик",
    home: "На главную",
    dateError:
      "Выберите даты: начало не раньше даты демо и в пределах года, поездка — до 90 дней.",
    resetDone: "Сценарий сброшен",
    checklistHint:
      "Пункты чек-листа — напоминания. Уточняйте требования для вашей поездки у официальных источников.",
    insuredNotice:
      "У вас уже есть страховка. Проверьте срок, территорию и условия действующего полиса.",
    countries: {
      TR: "Турция",
      AE: "ОАЭ",
      GE: "Грузия",
      TH: "Таиланд",
      OTHER: "Другая страна",
    },
    items: {
      documents: [
        "Проверьте документы",
        "Паспорт, срок действия и правила въезда для вашей поездки.",
      ],
      baggage: [
        "Уточните правила багажа",
        "Норма багажа и ручной клади зависит от билета и перевозчика.",
      ],
      insurance: [
        "Продумайте страховую защиту",
        "Сравните территорию, сроки, покрытие и исключения перед покупкой.",
      ],
      coverage: [
        "Проверьте действующий полис",
        "Совпадают ли страна, даты и участники с условиями страховки?",
      ],
      children: [
        "Подготовьте документы детей",
        "Уточните документы и разрешения для поездки с ребёнком.",
      ],
      sport: [
        "Проверьте покрытие активного отдыха",
        "Уточните, входят ли выбранные занятия в условия вашего полиса.",
      ],
    },
  },
  kk: {
    prototype: "SuperApp тұжырымдамасы · демо",
    scenarios: "Көрсетілім",
    choose: "Сценарийді таңдаңыз",
    synthetic: "Жасанды профильдер",
    reset: "↻ Сценарийді қайта бастау",
    yourBank: "Күнделікті банкіңіз",
    account: "Картадағы қолжетімді сома",
    forYou: "Дәл уақытында",
    history: "Соңғы операциялар",
    recent: "Қараша — желтоқсан",
    privacy: "Демо деректер. Нақты шоттар қосылмаған.",
    behind: "Қалай жұмыс істейді",
    decision: "Неліктен бұл ұсыныс",
    session: "Осы сценарий · ағымдағы сессия",
    engineHelp:
      "Модельге тек сапар белгілері мен тармақ кодтары беріледі. Жауап ережелермен тексеріледі.",
    limitations:
      "Өтінім жобасы демосессия кезінде сервер жадында сақталады. Бұл полисті рәсімдеу немесе бағаны есептеу емес.",
    travel: "Сапар",
    greeting: "Сәлем, ",
    demoDate: "Демо күні: ",
    persona: [
      "Әуе билетін сатып алды",
      "Күнделікті шығындар",
      "Онлайн сатып алу",
      "Сапарға дайындық",
      "BCC Travel пайдаланады",
    ],
    signal: "Нақтылап алайық",
    momentTitle: "Билет алынды.<br>Тағы не дайындау керек?",
    momentText:
      "Әуе билетін өз сапарыңызға алсаңыз, дайындық жоспарын бірге құрайық.",
    start: "Сапарға дайындалу",
    later: "Кейінірек",
    why: "Неліктен көріп тұрмын?",
    whyText:
      "Жақында әуе компаниясынан сатып алу болды. Билет кімге және қай бағытқа алынғанын білмейміз. Алдымен жоспарыңызды нақтылаймыз.",
    noTitle: "Бәрі тыныш",
    noText:
      "Қазір ұсыныс жасауға себеп жоқ. Күнделікті сатып алуларды жарнамаға айналдырмаймыз.",
    hiddenTitle: "Ұсыныс жасырылды",
    hiddenText: "Осы демосессияда қайта көрсетпейміз. Сапарыңыз сәтті болсын!",
    savedTitle: "Сапар жоспары дайын",
    savedText: "Өтінім жобасы сақталды. Мәліметтерді қайта тексере аласыз.",
    view: "Жобаны қарау",
    fact: "Операциядан алынған белгі",
    factText:
      "Соңғы 14 күнде әуе компаниясынан сатып алу. Бағытты анықтамаймыз.",
    unknown: "Алдымен сұраймыз",
    unknownText:
      "Билет басқа адамға алынуы мүмкін. Сақтандырудың бар-жоғын білмейміз.",
    action: "Бір пайдалы қадам",
    actionText:
      "Дайындық тізімі және өтінім жобасы. Ойдан шығарылған тарифтер мен автоматты сатып алу жоқ.",
    noFact: "Тиісті белгі жоқ",
    noFactText:
      "Таңдалған кезеңде сыртқы әуе билетін сатып алу жоқ. Витринаны бос қалдырамыз.",
    stopped: "Таңдауды ескереміз",
    stoppedText:
      "Ұсынысты жасырғаннан немесе жобаны дайындағаннан кейін қайта көрсетпейміз.",
    shown: "Ұсыныс көрсетілді",
    opened: "Жоспар ашылды",
    prepared: "Жоба дайындалды",
    local: "Жергілікті ережелер",
    ai: "Ollama · жауап тексерілді",
    kkNote: "Қазақша мәтінді тіл маманы тексеруі қажет.",
    error: "Әрекет орындалмады. Байланысты тексеріп, қайта көріңіз.",
    close: "Жабу",
    step: "Қадам",
    contextTitle: "Қандай сапар жоспарлап отырсыз?",
    contextIntro: "Маңызды тұстарды белгілеңіз. Жеке деректер қажет емес.",
    family: "Балалармен барамын",
    familyHint: "Баланың құжаттарын тексеруді қосамыз.",
    sport: "Белсенді демалыс жоспарлаймын",
    sportHint:
      "Таңдалған іс-шаралардың сақтандыруға кіретінін тексеруді еске саламыз.",
    insured: "Сақтандыруым бар",
    insuredHint: "Қолданыстағы полисті тексеруді ұсынамыз.",
    getPlan: "Жоспарымды құру",
    loading: "Жоспар дайындалуда…",
    planTitle: "Сапар алдында",
    planIntro: "Жауаптарыңызға сай қысқа тізім. Дайын тармақтарды белгілеңіз.",
    insuranceCTA: "Сақтандыру өтінімін дайындау",
    done: "Дайын",
    back: "Артқа",
    detailsTitle: "Сапар мәліметтері",
    detailsIntro:
      "Бұл деректер жоба үшін қажет. Шарттар мен баға рәсімдеу кезінде нақтыланады.",
    country: "Қайда барасыз?",
    selectCountry: "Елді таңдаңыз",
    startDate: "Басталу күні",
    endDate: "Аяқталу күні",
    travelers: "Саяхатшылар",
    next: "Деректерді тексеру",
    reviewTitle: "Бәрі дұрыс па?",
    reviewIntro: "Жобаны сақтамас бұрын мәліметтерді тексеріңіз.",
    dates: "Сапар мерзімі",
    people: "Адам саны",
    consent: "Сапар мәліметтерін растаймын",
    demoNotice:
      "Демо: ақша алынбайды, полис берілмейді. Жоба банкке немесе сақтандыру компаниясына жіберілмейді.",
    save: "Жобаны сақтау",
    saving: "Сақталуда…",
    successTitle: "Сапарға бір қадам жақын",
    successIntro:
      "Жоба дайын. Полисті сатып алу үшін BCC сақтандыру сервисіне қосылу қажет.",
    download: "Жобаны жүктеу",
    home: "Басты бетке",
    dateError:
      "Күндерді таңдаңыз: басталуы демо күнінен ерте емес, бір жыл ішінде. Сапар 90 күннен аспауы керек.",
    resetDone: "Сценарий қайта басталды",
    checklistHint:
      "Тізім тармақтары — еске салу. Сапар талаптарын ресми дереккөздерден нақтылаңыз.",
    insuredNotice:
      "Сақтандыруыңыз бар. Қолданыстағы полистің мерзімін, аумағын және шарттарын тексеріңіз.",
    countries: {
      TR: "Түркия",
      AE: "БАӘ",
      GE: "Грузия",
      TH: "Таиланд",
      OTHER: "Басқа ел",
    },
    items: {
      documents: [
        "Құжаттарды тексеріңіз",
        "Паспорт, жарамдылық мерзімі және сапарға қатысты кіру ережелері.",
      ],
      baggage: [
        "Жүк ережелерін нақтылаңыз",
        "Жүк пен қол жүгі нормасы билет пен тасымалдаушыға байланысты.",
      ],
      insurance: [
        "Сақтандыруды ойластырыңыз",
        "Сатып алмас бұрын аумақты, мерзімді, қамтуды және ерекшеліктерді салыстырыңыз.",
      ],
      coverage: [
        "Қолданыстағы полисті тексеріңіз",
        "Ел, күндер және қатысушылар сақтандыру шарттарына сәйкес келе ме?",
      ],
      children: [
        "Балалардың құжаттарын дайындаңыз",
        "Баламен сапарға қажетті құжаттар мен рұқсаттарды нақтылаңыз.",
      ],
      sport: [
        "Белсенді демалыс қамтуын тексеріңіз",
        "Таңдалған іс-шаралар полис шарттарына кіретінін нақтылаңыз.",
      ],
    },
  },
};
let lang = "ru",
  clients = [],
  client,
  demoDate = "",
  state = {},
  offers = [],
  plan,
  details = {},
  context = { family: false, sport: false, insured: false },
  loadVersion = 0,
  busy = false,
  toastTimer;
const $ = (s) => document.querySelector(s),
  t = (k) => copy[lang][k],
  esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
const dialog = $("#journey");
async function api(path, body) {
  const response = await fetch(path, {
    method: body === undefined ? "GET" : "POST",
    headers: body === undefined ? {} : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!response.ok) throw Error(response.status);
  return response.json();
}
function toast(message) {
  $("#toast").textContent = message;
  $("#toast").hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ($("#toast").hidden = true), 4500);
}
function translate() {
  document.documentElement.lang = lang;
  document
    .querySelectorAll("[data-t]")
    .forEach((el) => (el.textContent = t(el.dataset.t)));
  document.querySelectorAll("[data-lang]").forEach((el) => {
    el.classList.toggle("active", el.dataset.lang === lang);
    el.setAttribute("aria-pressed", String(el.dataset.lang === lang));
  });
  $("#close-dialog").setAttribute("aria-label", t("close"));
  $("#demo-date").textContent = t("demoDate") + demoDate;
  $("#kk-note").textContent = t("kkNote");
}
function render() {
  translate();
  $("#personas").innerHTML = clients
    .map(
      (c, i) =>
        `<button class="persona ${c.id === client.id ? "active" : ""}" data-client="${esc(c.id)}" aria-pressed="${c.id === client.id}"><span class="persona-icon">${esc(c.name[0])}</span><span><span class="persona-name">${esc(c.name)}</span><small>${t("persona")[i]}</small></span></button>`,
    )
    .join("");
  if (matchMedia("(max-width: 650px)").matches) {
    const strip = $("#personas"),
      active = strip.querySelector(".active");
    strip.scrollLeft +=
      active.getBoundingClientRect().left -
      strip.getBoundingClientRect().left -
      (strip.clientWidth - active.clientWidth) / 2;
  }
  $("#greeting").textContent = t("greeting") + client.name;
  $("#avatar").textContent = client.name[0];
  const closed = state.dismissed,
    saved = state.draft;
  $("#moment").innerHTML = saved
    ? `<div class="empty"><h3>${t("savedTitle")}</h3><p>${t("savedText")}</p><button class="secondary" data-action="view">${t("view")} ↗</button></div>`
    : closed
      ? `<div class="empty"><h3>${t("hiddenTitle")}</h3><p>${t("hiddenText")}</p></div>`
      : !offers.length
        ? `<div class="empty"><h3>${t("noTitle")}</h3><p>${t("noText")}</p></div>`
        : `<article class="moment"><svg class="flight-art" viewBox="0 0 160 190" fill="none" aria-hidden="true"><path d="M10 180C-20 75 155 170 105 44" stroke="#167d54" stroke-width="2" stroke-dasharray="5 7"/><path d="m85 18 26 10 19-7 4 6-17 12 3 22-7 4-9-20-18 6-4-5 14-12-13-10z" fill="#167d54"/></svg><div class="moment-main"><div class="eyebrow"><span>✦</span> ${t("signal")}</div><h3>${t("momentTitle")}</h3><p>${t("momentText")}</p><div class="moment-actions"><button class="primary" data-action="start">${t("start")} <span>↗</span></button><button class="text-button" data-action="dismiss">${t("later")}</button></div><details class="why"><summary>${t("why")}</summary><p>${t("whyText")}<br>${esc(offers[0].trigger)} · ${esc(offers[0].date)}</p></details></div></article>`;
  $("#transactions").innerHTML = [...client.txns]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4)
    .map(
      (tx) =>
        `<div class="transaction"><div class="merchant-icon" aria-hidden="true">${tx.mcc === 4511 ? "↗" : esc(tx.merchant[0])}</div><div class="txn-copy"><strong>${esc(tx.merchant)}</strong><small>${esc(tx.date)}${tx.via_bcc ? " · BCC Travel" : ""}</small></div><span class="amount">−${new Intl.NumberFormat(lang === "kk" ? "kk-KZ" : "ru-RU").format(tx.amount)} ₸</span></div>`,
    )
    .join("");
  const evidence =
    state.seen || offers.length
      ? [
          ["fact", "factText"],
          ["unknown", "unknownText"],
          closed || saved
            ? ["stopped", "stoppedText"]
            : ["action", "actionText"],
        ]
      : [
          ["noFact", "noFactText"],
          ["unknown", "unknownText"],
        ];
  $("#explanation").innerHTML = evidence
    .map(
      (pair, i) =>
        `<div class="evidence"><span class="evidence-num">0${i + 1}</span><div><strong>${t(pair[0])}</strong><p>${t(pair[1])}</p></div></div>`,
    )
    .join("");
  $("#funnel").innerHTML = [
    ["shown", state.seen],
    ["opened", state.opened],
    ["prepared", !!saved],
  ]
    .map(
      ([key, value]) =>
        `<div class="funnel-row"><span>${t(key)}</span><b>${value ? "01" : "00"}</b></div>`,
    )
    .join("");
  $("#engine").textContent = t(state.source === "ollama" ? "ai" : "local");
  $("#workspace").setAttribute("aria-busy", "false");
}
async function selectClient(id) {
  $("#toast").hidden = true;
  const version = ++loadVersion;
  $("#workspace").setAttribute("aria-busy", "true");
  const result = await api(`/clients/${id}/offers`);
  if (version !== loadVersion) return;
  client = clients.find((c) => c.id === id);
  state = result.state;
  offers = result.offers;
  details = {};
  context = { family: false, sport: false, insured: false };
  render();
}
function shell(step, title, intro, body) {
  $("#progress-fill").style.width = `${step * 25}%`;
  $("#journey-body").innerHTML =
    `<div class="step-label">${t("step")} ${step} / 4</div><h2 id="dialog-title" tabindex="-1">${title}</h2><p class="intro">${intro}</p>${body}<p class="error" id="form-error" role="alert"></p>`;
  if (!dialog.open) dialog.showModal();
  $("#dialog-title").focus();
}
function contextStep() {
  shell(
    1,
    t("contextTitle"),
    t("contextIntro"),
    `<form id="context-form">${["family", "sport", "insured"].map((key) => `<label class="option"><input type="checkbox" name="${key}" ${context[key] ? "checked" : ""}><span>${t(key)}<small>${t(key + "Hint")}</small></span></label>`).join("")}<div class="dialog-actions"><button class="primary" type="submit">${t("getPlan")} →</button></div></form>`,
  );
}
function planStep() {
  shell(
    2,
    t("planTitle"),
    t("planIntro"),
    `<div>${plan.items.map((id, i) => `<label class="check-item"><input type="checkbox" aria-label="${esc(t("items")[id][0])}"><div><strong>${t("items")[id][0]}</strong><p>${t("items")[id][1]}</p></div></label>`).join("")}</div><p class="footnote">${t("checklistHint")}</p>${context.insured ? `<p class="notice">${t("insuredNotice")}</p>` : ""}<div class="dialog-actions"><button class="secondary" data-action="context">${t("back")}</button><button class="primary" data-action="${context.insured ? "close" : "details"}">${t(context.insured ? "done" : "insuranceCTA")} →</button></div>`,
  );
}
function addDays(date, n) {
  const d = new Date(date + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
function addYear(date) {
  const d = new Date(date + "T00:00:00Z");
  d.setUTCFullYear(d.getUTCFullYear() + 1);
  return d.toISOString().slice(0, 10);
}
function detailsStep() {
  shell(
    3,
    t("detailsTitle"),
    t("detailsIntro"),
    `<form id="details-form"><label class="field">${t("country")}<select name="country" required><option value="">${t("selectCountry")}</option>${Object.entries(
      t("countries"),
    )
      .map(
        ([value, label]) =>
          `<option value="${value}" ${details.country === value ? "selected" : ""}>${label}</option>`,
      )
      .join(
        "",
      )}</select></label><div class="field-row"><label class="field">${t("startDate")}<input type="date" name="start" required min="${demoDate}" max="${addYear(demoDate)}" value="${esc(details.start || addDays(demoDate, 7))}"></label><label class="field">${t("endDate")}<input type="date" name="end" required min="${demoDate}" value="${esc(details.end || addDays(demoDate, 14))}"></label></div><label class="field">${t("travelers")}<select name="travelers">${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}" ${Number(details.travelers || (context.family ? 2 : 1)) === n ? "selected" : ""}>${n}</option>`).join("")}</select></label><div class="dialog-actions"><button type="button" class="secondary" data-action="plan">${t("back")}</button><button class="primary" type="submit">${t("next")} →</button></div></form>`,
  );
}
function summary(d) {
  return `<div class="review-row"><span>${t("country")}</span><strong>${esc(t("countries")[d.country])}</strong></div><div class="review-row"><span>${t("dates")}</span><strong>${esc(d.start)} — ${esc(d.end)}</strong></div><div class="review-row"><span>${t("people")}</span><strong>${esc(d.travelers)}</strong></div>`;
}
function reviewStep() {
  shell(
    4,
    t("reviewTitle"),
    t("reviewIntro"),
    `${summary(details)}<p class="notice">${t("demoNotice")}</p><form id="review-form"><label class="option"><input type="checkbox" required name="consent"><span>${t("consent")}</span></label><div class="dialog-actions"><button type="button" class="secondary" data-action="details">${t("back")}</button><button class="primary" type="submit">${t("save")}</button></div></form>`,
  );
}
function successStep() {
  shell(
    4,
    t("successTitle"),
    t("successIntro"),
    `<div class="success-icon" aria-hidden="true">✓</div>${summary(state.draft)}<p class="notice">${t("demoNotice")}</p><div class="dialog-actions"><button class="secondary" data-action="download">${t("download")} ↓</button><button class="primary" data-action="close">${t("home")}</button></div>`,
  );
}
async function withBusy(fn, button, label) {
  if (busy) return;
  busy = true;
  const previous = button?.textContent;
  if (button) {
    button.disabled = true;
    if (label) button.textContent = label;
  }
  $("#close-dialog").disabled = true;
  try {
    await fn();
  } catch (error) {
    if (dialog.open && $("#form-error"))
      $("#form-error").textContent = t("error");
    else toast(t("error"));
    console.error("Demo request failed:", error.message);
  } finally {
    busy = false;
    $("#close-dialog").disabled = false;
    if (button?.isConnected) {
      button.disabled = false;
      button.textContent = previous;
    }
  }
}
document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button || busy) return;
  if (button.dataset.lang) {
    $("#toast").hidden = true;
    lang = button.dataset.lang;
    translate();
    if (client) render();
    return;
  }
  if (button.dataset.client) {
    withBusy(() => selectClient(button.dataset.client), button);
    return;
  }
  const action = button.dataset.action;
  if (action === "start" || action === "context") contextStep();
  if (action === "plan") planStep();
  if (action === "details") detailsStep();
  if (action === "view") successStep();
  if (action === "close" || button.id === "close-dialog") dialog.close();
  if (action === "dismiss")
    withBusy(async () => {
      state = await api(`/clients/${client.id}/dismiss`, {});
      offers = [];
      render();
    }, button);
  if (button.id === "reset")
    withBusy(async () => {
      await api(`/clients/${client.id}/reset`, {});
      await selectClient(client.id);
      toast(t("resetDone"));
    }, button);
  if (action === "download") {
    const d = state.draft;
    const text = `BCC Moments · ${t("savedTitle")}\n\n${t("country")} ${t("countries")[d.country]}\n${t("dates")}: ${d.start} — ${d.end}\n${t("people")}: ${d.travelers}\n\n${t("demoNotice")}\n`;
    const url = URL.createObjectURL(
      new Blob([text], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "bcc-moments-demo.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
});
document.addEventListener("submit", (event) => {
  const form = event.target;
  if (!["context-form", "details-form", "review-form"].includes(form.id))
    return;
  event.preventDefault();
  if (busy) return;
  const data = new FormData(form),
    button = event.submitter;
  if (form.id === "context-form")
    withBusy(
      async () => {
        context = Object.fromEntries(
          ["family", "sport", "insured"].map((k) => [k, data.has(k)]),
        );
        plan = await api(`/clients/${client.id}/plan`, context);
        state.opened = true;
        state.source = plan.source;
        render();
        planStep();
      },
      button,
      t("loading"),
    );
  if (form.id === "details-form") {
    details = {
      country: data.get("country"),
      start: data.get("start"),
      end: data.get("end"),
      travelers: Number(data.get("travelers")),
    };
    if (
      details.start < demoDate ||
      details.start > addYear(demoDate) ||
      details.end < details.start ||
      details.end > addDays(details.start, 90)
    ) {
      $("#form-error").textContent = t("dateError");
      return;
    }
    reviewStep();
  }
  if (form.id === "review-form")
    withBusy(
      async () => {
        state = await api(`/clients/${client.id}/prepare`, {
          ...details,
          consent: data.has("consent"),
        });
        offers = [];
        render();
        successStep();
      },
      button,
      t("saving"),
    );
});
dialog.addEventListener("close", () => {
  const target =
    $("[data-action='view']") || $("[data-action='start']") || $("#reset");
  target?.focus({ preventScroll: true });
});
dialog.addEventListener("cancel", (event) => {
  if (busy) event.preventDefault();
});
translate();
(async () => {
  try {
    const data = await api("/clients");
    clients = data.clients;
    demoDate = data.date;
    await selectClient(clients[0].id);
  } catch (error) {
    $("#moment").innerHTML =
      `<p class="error">${t("error")}</p><button class="secondary" id="retry">↻ ${t("reset")}</button>`;
    $("#retry").addEventListener("click", () => location.reload());
    $("#workspace").setAttribute("aria-busy", "false");
  }
})();
