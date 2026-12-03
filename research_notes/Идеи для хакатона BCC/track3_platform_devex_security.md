# Track 3: платформа, DevEx, безопасность и процессы экосистемы (BCC, 2025–2026)

Пометки: [SELF] = данные, которые сообщила сама компания или вендор; [OLD] = до 2025 года; [UNVERIFIED] = в этой сессии не перепроверено по первоисточнику. Сегодня 2026-12-03.

## 1. Внутренние платформы разработки и AI для инженеров в банках: что измерено?

### Takeaway
Крупные банки сообщают о росте продуктивности разработчиков на 10–20% от AI-ассистентов (JPMorgan, Goldman) и о кратном выигрыше на узких задачах вроде миграций (Nubank 8x). Почти все цифры сообщили сами компании или вендоры. Независимые данные неоднозначны. В DORA 2025 AI называется «усилителем»: при слабой платформе растёт нестабильность, а METR намерил замедление опытных разработчиков на 19%. Самая полезная для BCC модель: собственный «agent harness» в стиле Monzo Agent Chip, где AI подключён к Slack, трекеру задач, Git и наблюдаемости, а не просто чат.

### Cited Findings
- JPMorgan: по словам глобального CIO Lori Beer (март 2025), «десятки тысяч» инженеров повысили продуктивность на 10–20% с собственным coding assistant банка. Как именно меряли, не раскрыто [SELF] — [Reuters via Yahoo Finance](https://finance.yahoo.com/news/jpmorgan-engineers-efficiency-jumps-much-190410471.html); [iTnews](https://www.itnews.com.au/news/jpmorgan-engineers-efficiency-rises-with-coding-assistant-615735?edate=20250317&eid=1)
- По наблюдению Chase, ускорение кодинга сдвигает узкое место в тестирование, документацию и деплой. Поэтому AI внедряют по всему SDLC — [American Banker](https://www.americanbanker.com/news/why-chase-is-rethinking-workflows-as-ai-adoption-accelerates)
- Goldman Sachs (июль 2025) пилотирует автономного агента Devin рядом с ~12 000 разработчиков и планирует масштабировать его «в тысячи». «В 3–4 раза» производительнее прошлых AI-инструментов: это ожидание CIO Marco Argenti, а не измерение. Отдельно звучала цифра ~20% прироста от AI-инструментов вообще [SELF] — [Fortune](https://fortune.com/2025/07/14/goldman-sachs-ai-powered-software-engineer-devin-new-employee-increase-productivity-fears-of-job-replacement/); [NBC/CNBC](https://www.nbcchicago.com/news/business/money-report/goldman-sachs-is-piloting-its-first-autonomous-coder-in-major-ai-milestone-for-wall-street/3787263/)
- Nubank: миграция монолита ETL (8 лет, миллионы строк, ~100 000 реализаций data class, план на 18 месяцев и 1000+ инженеров) с Devin. CTO Vitor Olivier называет выигрыш 8x, страница вендора — 12x по сэкономленным инженерным часам и >20x по стоимости [SELF, vendor] — [Devin customers](https://devin.ai/customers)
- Monzo Agent Chip (пост 13.08.2026). Собственный агент работает в Slack, Linear, GitHub и локально. Есть «чипы» Alert investigation, Incident responder, Code reviews и Team responder. Пишет ~10% всех смерженных PR, выполняет >1800 задач в день, MVP сделали примерно за 3 недели. Агент запускается в sandbox, внешний доступ только через proxy и MCP-gateway, модель заменяемая. Время, MTTR и точность в посте не измеряются [SELF] — [Monzo blog](https://monzo.com/blog/building-agent-chip)
- Monzo: несколько тысяч микросервисов, собственный инцидент-тулинг в Slack (/incident), PagerDuty для расписаний [часть данных OLD] — [Monzo: how we respond to incidents (2019)](https://monzo.com/blog/2019/07/08/how-we-respond-to-incidents); [Monzo: evolved on-call](https://monzo.com/blog/how-weve-evolved-on-call-at-monzo); [diginomica](https://diginomica.com/inside-look-how-monzo-handles-critical-incidents-and-stays-online)
- DBS. GenAI-ассистентом для инженеров пользуются >80% tech- и data-сотрудников DBS India (автодополнение, дебаг, документация) — [DBS India](https://www.dbs.com/india/newsroom_media/what-ai-at-scale-looks-like-inside-dbs-bank-india.page). Инструмент JIRA Assist дал снижение на 81% среднемесячного числа инцидентов от change requests [SELF, годовой отчёт 2024] — [DBS AR 2024 CIO statement](https://www.dbs.com/annualreports/2024/cio-statement.html). В 2025 году введён GenAI framework (переиспользуемые компоненты, guardrails, prompt engineering) — [DBS AR 2025](https://www.dbs.com/annualreports/2025/cio-statement.html)
- Сбер GigaCode. Доля принятого командами AI-кода выросла с 45% в начале 2025 года до 69% в конце. В среднем в месяц принимается ~2 млн строк. С ноября 2025 есть агентный режим (сам находит файлы, запускает тесты, делает коммит). «На 2–3% точнее Copilot» — внутренний тест [SELF] — [Habr](https://habr.com/ru/articles/1009838); [sber.pro](https://sber.pro/publication/sberbank-predstavil-gigacode-20-uluchshennogo-ai-assistenta-dlya-uskoreniya-razrabotki-po/); [CNews 2026](https://zoom.cnews.ru/soft/news/line/2026-06-19_ot_assistentov_k_agentam/print)
- DORA 2025 (~5000 респондентов, 23.09.2025). AI на работе используют ~90% (+14 п.п.). Свыше 80% видят рост продуктивности, но ~30% мало доверяют сгенерированному коду. AI рассматривается как «усилитель»: выигрывают команды со слабосвязанной архитектурой и быстрым feedback. Предложены AI Capabilities Model (7 практик) и 7 архетипов команд. Связь AI с throughput стала положительной, с нестабильностью сохраняется — [Google blog](https://blog.google/technology/developers/dora-report-2025/); [dora.dev](https://dora.dev/dora-report-2025/); [TechTarget](https://www.techtarget.com/searchsoftwarequality/news/366631712/Google-DORA-Software-delivery-caught-up-to-AI-coding-tools)
- DORA 2024: +25% adoption AI связано с −1,5% delivery throughput и −7,2% delivery stability [OLD, UNVERIFIED in session] — [DORA 2024](https://dora.dev/research/2024/dora-report/)
- METR RCT (июль 2025): 16 опытных OSS-разработчиков, 246 задач. С AI задачи заняли на 19% больше времени, хотя сами разработчики думали, что ускорились на ~20% — [METR](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/); [arXiv 2507.09089](https://arxiv.org/pdf/2507.09089)
- Copilot RCT: на изолированной задаче (HTTP-сервер на JS) были быстрее на 55,8% [OLD 2023, UNVERIFIED in session] — [arXiv 2302.06590](https://arxiv.org/abs/2302.06590)
- BCC: IT-дочка bcc-hub, >800 специалистов (аналитики, разработчики, QA, DevOps), есть несколько платформенных команд, мобильная разработка кроссплатформенная. 1 марта 2025 запущен BCC Business — [BCC journal: interview Ruslan Yensebayev](https://www.bcc.kz/en/bcc-journal/Interview-with-Ruslan-Yensebayev/); [weproject](https://www.weproject.media/articles/detail/pochemu-spetsialisty-vybirayut-bank-tsentrkredit-4-istorii-o-karere-kulture-i-vozmozhnostyakh-dlya-r/?amp=y); [digitalbusiness.kz](https://digitalbusiness.kz/2025-05-14/finansist-stal-aytishnikom-i-vozglavil-razrabotku-bankovskogo-prilozheniya-dlya-biznesa/)

### Inferences
- Реалистичный бенчмарк для бизнес-кейса: +10–20% времени разработчика (JPM/Goldman, самоотчёт), а не 55%. На 800 IT-специалистов BCC, если считать ~300 разработчиков × 10% × 1700 ч/год, выходит ~50 тыс. ч/год. Это грубая оценка, и численность разработчиков в bcc-hub неизвестна.
- Ценнее всего AI не в автодополнении, а в том, что «вокруг кода»: ревью, релизы, инциденты, change risk. Так сдвигают узкое место по American Banker и DORA. DBS показывает пример: −81% инцидентов от изменений.
- Monzo доказывает, что банк может за ~3 недели собрать собственный безопасный harness (sandbox + proxy + MCP). Это готовая архитектура для хакатонной демки.

### Gaps
- Не нашёл первоисточников по Т-Банку (внутренний AI-кодинг, Nemo) и по инженерным практикам Kaspi. Публичных метрик у Kaspi нет.
- Не нашёл внутреннего RCT Google (~21%), поэтому цифру не использовать.
- Подтверждения, что бэкенд BCC написан на Go и BCC позиционирует приложение как super-app, в открытых источниках не нашлось. Это взято из брифа.

## 2. AI для эксплуатации: триаж инцидентов, скоринг релизного риска, release notes, аномалии в логах, связь отзывов с релизами, on-call копилоты

### Takeaway
Лучшие промышленные доказательства есть по скорингу риска изменений (Meta Diff Risk Score, DBS JIRA Assist) и по агентному триажу алертов (Adobe: −90% mean time to insight). Цифры вида «MTTR −40%» почти все из маркетинга вендоров (Rootly и др.). Связь отзывов в сторах и жалоб с релизами в открытых банковских кейсах не найдена. Это ниша для уникальной идеи.

### Cited Findings
- Meta Diff Risk Score (DRS): модель оценивает вероятность, что diff вызовет SEV. В период «заморозки» 2024 года благодаря ей смерджили 10 000+ изменений, которые иначе бы ждали, при минимальном влиянии на прод. Код-изменения дают плюрализм SEV — [Meta Engineering, Aug 2025](https://engineering.fb.com/2025/08/06/developer-tools/diff-risk-score-drs-ai-risk-aware-software-development-meta/)
- В проде Meta использует логистическую регрессию (устойчиво и быстро). Risk-aligned LLM ловят в 1,05–1,52 раза больше SEV, чем логрегрессия — [arXiv 2410.06351](https://arxiv.org/html/2410.06351v1)
- Для конфиг-изменений код-ориентированный DRS почти не различает риск. Отдельная модель CORA: gradient boosting с весами по тяжести SEV — [Meta paper via search](https://engineering.fb.com/?p=22791). Health checks: пилот GBM на ~5% сервисов, предсказывает вероятность сбоя деплоя по метрикам — [arXiv 2608.20513](https://arxiv.org/pdf/2608.20513)
- Prime Video: объём (добавленные и удалённые строки) — шумный предиктор, структурная сложность кода — гораздо сильнее — [arXiv 2607.06766](https://arxiv.org/pdf/2607.06766)
- Регулируемый банк (2026): сравнение rule-based change-risk scoring с GBM и объяснения через SHAP — [arXiv 2604.13462](https://arxiv.org/html/2604.13462)
- Adobe, агентный триаж алертов в e-commerce: в проде mean time to insight −90% по сравнению с ручным триажем при сопоставимой точности диагноза [preprint 2026] — [arXiv 2602.02585](https://arxiv.org/pdf/2602.02585)
- Rootly и другие заявляют «MTTR −40%». Это вендорский контент без проверяемой методологии [SELF, vendor] — [Rootly](https://rootly.com/sre/cut-mttr-by-40-using-ai-for-automated-incident-triage)
- Рекомендуется мерить отдельно этапы: time to acknowledge, time to triage, investigation time — [Rootly](https://rootly.com/blog/ai-in-incident-response-how-automation-improves-mttr.md)
- Стоимость простоя. По New Relic 2025 Observability Forecast (156 лидеров FS), час high-impact outage в финсекторе стоит $1,8 млн; в отчёте 2024 года медиана $2,2 млн. В британских инвестбанках средний сбой длится >1 ч и стоит £600k — [BusinessWire/New Relic](https://www.businesswire.com/news/home/20260120839074/en/%241.8-Million-Per-Hour-New-Relic-Report-Details-the-Staggering-Cost-of-High-Impact-IT-Outages-for-Financial-Services-Companies?hl=en-US); [IT Brief](https://itbrief.news/story/financial-services-face-outages-costing-usd-2-2-million-per-hour); [ComputerWeekly](https://www.computerweekly.com/news/366634484/UK-investment-bank-IT-outages-cost-600k-an-hour)
- Monzo Agent Chip уже работает как on-call копилот: собирает контекст, предлагает вероятные причины, пишет черновик фикса — [Monzo](https://monzo.com/blog/building-agent-chip)

### Inferences
- Цифры западного опроса для банка из Казахстана завышены. В питче лучше считать стоимость простоя снизу: упущенные транзакции и комиссии за час, нагрузка на колл-центр, штрафы. Можно сказать «даже 1% от $1,8 млн/ч».
- Для 2 дней проще всего сделать explainable логрегрессию или GBM с признаками изменения (сервис, размер diff, затронутые файлы, автор, время, история инцидентов сервиса). Так делает Meta, и это лучше «LLM-оракула».

### Gaps
- Нет публичных банковских данных о точности LLM в RCA и о снижении MTTR в контролируемом эксперименте.
- Не найдено кейсов, где отзывы в App Store / Google Play или жалобы автоматически связывают с конкретным релизом в банках.

## 3. Безопасность и антифрод для super-app в Казахстане

### Takeaway
Мошенничество в Казахстане растёт. Есть данные: 26,3 тыс. интернет-мошенничеств за 11 мес. 2025 (+20,3%), ущерб 11,2 млрд тг по уголовным делам, оценки до >29 млрд тг. Основные векторы: вишинг (лжебанк, лжеполиция), лжеинвестиции, дропы. Антифрод-центр НБРК подключил 200+ организаций и пилотирует сессионный антифрод, который анализирует поведение в приложении до перевода. Это прямой мостик к хакатонной идее real-time предупреждения.

### Cited Findings
- Антифрод-центр НБРК, первые ~10 месяцев (11.06.2025): 200+ участников (банки, МФО, операторы связи, госорганы), 60 000+ инцидентов, предотвращено >2,5 млрд тг. Телефонное мошенничество — 22%, лжеинвестирование и дропперские карты — 19%. Планы: пилот сессионного антифрода в 2025 году (поведение в приложении до перевода), затем транзакционный антифрод на уровне национальных платёжных систем, прогноз схем с помощью AI, интеграция с базами Генпрокуратуры и операторов связи, серые и чёрные списки, упрощённый возврат средств. АРРФР ужесточает требования к антифрод-системам — [НБРК](https://nationalbank.kz/ru/news/informacionnye-soobshcheniya/17702)
- Итоги 2025 года (на 01.01.2026): 80 871 инцидент, заблокировано 2,8 млрд тг, возвращено >500 млн тг. Есть только в одном вторичном источнике, нужна сверка с НБРК — [dknews](https://dknews.kz/ru/finansy/384037-antifrod-centr-protiv-aferistov-skolko-deneg-udalos)
- Январь–ноябрь 2025: 26,3 тыс. уголовных правонарушений по интернет-мошенничеству (+20,3% г/г), ущерб 11,2 млрд тг (за весь 2024 — 11,4 млрд). Kursiv оценивает потери в 2025 году в >29 млрд тг; методики расходятся — [Informburo](https://informburo.kz/novosti/rekordnoe-kolicestvo-skolko-slucaev-mosennicestva-v-seti-zaregistrirovali-v-kazaxstane-v-2025-godu); [Kursiv](https://kz.kursiv.media/2025-12-31/svvo-tainyi-santa-i-zvonki-kak-moshenniki-obmanyvali-kazahstanczev-v-2025-godu/amp/); [finratings](https://finratings.kz/news/10417-kak-moshenniki-obmanuli-kazakhstantsev-na-milliardy-v-2025-godu/)
- Алматинцы отдали мошенникам свыше 25 млрд тг (период уточнить в первоисточнике) — [Казправда](https://kazpravda.kz/n/svyshe-25-mlrd-tenge-otdali-almatintsy-v-ruki-moshennikov/)
- Дропперство: статья 232-1 УК РК (с сентября 2025, до 7 лет). С сентября 2025 возбуждено 700+ дел. Через дропперов выведено ~400 млн тг — [Kapital](https://kapital.kz/gosudarstvo/149376/pyateryh-dropperov-lishili-svobody-v-sko-za-uchastie-v-moshennicheskih-shemah.html); [Azattyq Ruhy](https://rus.azattyq-ruhy.kz/zakon-i-poriadok/111041-cherez-dropperov-moshenniki-vyveli-400-mln-tenge-u-kazakhstantsev); [МВД / Казправда](https://kazpravda.kz/n/mvd-predupredilo-kazahstancev-o-posledstviyah-pomoshchi-moshennikam/)
- По Генпрокуратуре, чаще всего встречаются вишинг и ложные SMS от имени банков и силовиков. В полицию обращаются лишь 20,7% столкнувшихся. Деньги «исчезают за 3 минуты» (киберпол) — [Informburo](https://informburo.kz/novosti/rekordnoe-kolicestvo-skolko-slucaev-mosennicestva-v-seti-zaregistrirovali-v-kazaxstane-v-2025-godu); [bes.media](https://bes.media/amp/dengi-ischezayut-za-tri-minuty-kiberpol-raskryl-shemy-obmana-kazahstantsev/)
- Меры банков. Заморозка перевода примерно на сутки при настойчивых переводах на подозрительный счёт. AI-аудиозвонок в приложении с контрольными вопросами («действуете по указанию службы безопасности?»). В сложных случаях банк вызывает в офис с родственником. Kaspi оставляет за собой право ограничить доступ или расторгнуть договор. Для всех банков это не обязательная норма; даты публикаций противоречивы — [digitalbusiness.kz](https://digitalbusiness.kz/2025-09-18/iz-za-mobilnogo-perevoda-vas-mogut-vizvat-v-bank-s-semey-novaya-initsiativa-natsbanka/)
- По данным АРРФР, после мер 2025 года мошеннических займов стало меньше на 41% по количеству и на 77% по объёму (против 2024). Halyk делает ставку на технологии и «психологию» — [bes.media](https://bes.media/news/banki-usilivayut-zashitu-ot-moshennikov-s-pomoshyu-tehnologiy-i-dazhe-psihologii/)
- Контекст РФ (полезен как бенчмарк обратной стороны). Жалобы на антифрод-меры в 2025 году выросли в 2,3 раза (18 → 40,5 тыс.). Объём операций без согласия +6,4%, количество +31,2%. С 1.09.2025 действуют периоды охлаждения по кредитам — [Коммерсант](https://kommersant.ru/doc/9062106); [ЦБ РФ](https://cbr.ru/faq/information_security/cooling-off_period/)
- Безопасность mini-apps. Исследование RAID 2023 охватило 110 993 мини-приложения WeChat: у 36 425 (32,8%) утекли секреты аутентификации. Причины: разработчики не следуют гайдам, платформа не принуждает к ограничениям [OLD] — [arXiv 2307.09317](https://arxiv.org/pdf/2307.09317). По CCS 2023, из 3,45 млн мини-программ у 40 880 утёк master key (appsecret), что даёт захват аккаунтов и абуз промо [OLD] — [arXiv 2306.08151](https://arxiv.org/pdf/2306.08151). Систематизация: 9 классов уязвимостей miniapp (SQLi, логика, XSS) — [arXiv 2311.11382](https://arxiv.org/pdf/2311.11382)

### Inferences
- Регулятор (сессионный антифрод НБРК) и практика банков (AI-звонок, задержка) указывают на один паттерн: анализировать сессию и контекст до перевода (звонок во время сессии, удалённый доступ, новый получатель, необычная сумма, «спешка») и показывать персональное предупреждение. Его можно продемонстрировать за 2 дня на синтетических событиях.
- Обратная сторона: ложные срабатывания вызывают жалобы (РФ: ×2,3). KPI должен включать friction: долю ложных блокировок и время до разблокировки.
- Для партнёрской mini-app платформы главные риски по исследованиям WeChat: секреты в клиентском коде и избыточные права. Нужен линтер секретов в CI, scoped OAuth-токены через API gateway и manifest прав.

### Gaps
- Нет официальной статистики именно по SIM-swap в Казахстане.
- Не нашёл текста нормативных требований НБРК и АРРФР к банкам по обязательному подключению и SLA обмена с антифрод-центром.
- Не нашёл, как устроены партнёрская или мини-приложенческая платформа и SDK у Kaspi, Halyk, Freedom.

## 4. Процессы экосистемы и идеи для хакатона (5 человек, 2 дня, рабочая демо)

### Takeaway
Самые сильные по соотношению «доказательная база / уникальность / реализуемость за 2 дня» идеи: (A) скоринг риска релиза с explainability и гейтом в CI, (B) on-call/incident копилот, связывающий алерт с последним релизом, (C) монитор «релиз → отзывы и жалобы», (D) real-time предупреждение о мошенничестве на основе сессии, (E) security-гейт для партнёрских mini-apps. От «просто AI-чата» их отличает работа на реальных артефактах пайплайна (MR, деплои, алерты, отзывы, события сессии) и измеримый KPI.

### Cited Findings (бенчмарки для идей)
- Release risk: Meta DRS (10 000+ изменений в freeze) — [Meta](https://engineering.fb.com/2025/08/06/developer-tools/diff-risk-score-drs-ai-risk-aware-software-development-meta/); DBS JIRA Assist (−81% инцидентов от изменений) — [DBS AR 2024](https://www.dbs.com/annualreports/2024/cio-statement.html)
- Incident triage: Adobe −90% mean time to insight — [arXiv 2602.02585](https://arxiv.org/pdf/2602.02585); Monzo Agent Chip (alert investigation, incident responder) — [Monzo](https://monzo.com/blog/building-agent-chip)
- Стоимость простоя $1,8 млн/ч (FS, опрос) — [New Relic](https://www.businesswire.com/news/home/20260120839074/en/%241.8-Million-Per-Hour-New-Relic-Report-Details-the-Staggering-Cost-of-High-Impact-IT-Outages-for-Financial-Services-Companies?hl=en-US)
- Антифрод: 22% телефонное мошенничество, сессионный антифрод НБРК — [НБРК](https://nationalbank.kz/ru/news/informacionnye-soobshcheniya/17702); 11,2 млрд тг ущерба за 11 мес. 2025 — [Informburo](https://informburo.kz/novosti/rekordnoe-kolicestvo-skolko-slucaev-mosennicestva-v-seti-zaregistrirovali-v-kazaxstane-v-2025-godu)
- Mini-app secrets leakage 32,8% — [arXiv 2307.09317](https://arxiv.org/pdf/2307.09317)
- DORA: AI-выигрыш зависит от быстрых feedback loops и платформы — [dora.dev](https://dora.dev/dora-report-2025/)

### Идеи (scope / KPI / бенчмарк / риски / сложность / уникальность)

**A. Release Risk Gate для GitLab MR (Go-сервисы)**
- Демо за 2 дня. Сервис на Go или Python забирает метаданные MR через GitLab API: diff stats, затронутые пакеты, сложность (gocyclo), покрытие, автора, время релиза, историю инцидентов сервиса (CSV). Логрегрессия или GBM на синтетике плюс SHAP-объяснение. LLM пишет человеческое резюме риска и чек-лист для ревьюера. Job в `.gitlab-ci.yml` комментирует MR и блокирует при score > порога, если нет approve от senior.
- KPI: change failure rate (DORA), доля инцидентов от изменений, precision@top-10% рискованных MR, lead time для low-risk MR (их можно авто-апрувить).
- Бенчмарк: Meta DRS, DBS −81%. Prime Video: сложность важнее размера diff.
- Риски: нет размеченной истории инцидентов (решение: синтетика плюс план разметки), «гейт» раздражает разработчиков, ложная уверенность.
- Сложность средняя. Уникальность высокая: модель объяснимая и встроена в пайплайн, это не чат.

**B. Incident Copilot «что изменилось?» (on-call)**
- Демо. Webhook алерта (Prometheus/Grafana или мок) → бот в Telegram/Slack собирает контекст: последние деплои сервиса и его зависимостей (GitLab API), всплески ошибок в логах (простой z-score / Drain по шаблонам логов), связанные runbooks. LLM ранжирует гипотезы со ссылками и предлагает rollback-команду. Потом генерирует черновик постмортема.
- KPI: MTTA, MTTR (с разбивкой acknowledge / triage / investigation), доля инцидентов, где корректная гипотеза в топ-3.
- Бенчмарк: Adobe −90% time to insight, Monzo Agent Chip. Цена простоя: $1,8 млн/ч (верхняя граница).
- Риски: галлюцинации (решение: только факты со ссылками), доступ к прод-логам и ПДн (маскирование, on-prem модель), нужна интеграция с реальной наблюдаемостью.
- Сложность средняя. Уникальность: связка алерт ↔ деплой ↔ лог-аномалия, а не чат по документации.

**C. Release ↔ Voice of Customer монитор**
- Демо. Парсер отзывов Google Play / App Store (публичные API или scraping) плюс мок-жалобы колл-центра → классификация LLM (тема, тональность, ru/kk/en) → корреляция всплеска темы с версией приложения и датой релиза (changelog из GitLab tags). Автоматический алерт «после 5.12.0 +300% жалоб на вход по биометрии» с ссылкой на MR. Бонус: автогенерация release notes из MR и коммитов для стора и для внутреннего релиз-менеджмента.
- KPI: время от релиза до обнаружения регрессии (time-to-detect), доля регрессий, найденных раньше, чем пришёл тикет, часы релиз-менеджера на release notes.
- Бенчмарк: публичных банковских кейсов не найдено (это gap и одновременно уникальность). Опереться на DORA (feedback loops).
- Риски: шум и малый объём отзывов, мультиязычие (казахский), ложные корреляции.
- Сложность низкая или средняя. Уникальность высокая: в найденных источниках у банков такого нет.

**D. Real-time Scam Shield (сессионный антифрод в приложении)**
- Демо. Поток событий сессии (мок SDK): активный звонок во время сессии, приложение удалённого доступа, новый получатель, сумма относительно истории, получатель из «серого списка» (мок), скорость действий. Правила плюс лёгкая модель дают risk score. Персональное предупреждение с объяснением схемы («вам звонят от "службы безопасности"? Банк так не делает») плюс cooling-off на 1 час, кнопка «позвонить в банк». Дашборд для антифрод-аналитика и экспорт инцидента в формате обмена (мок антифрод-центра).
- KPI: предотвращённый ущерб (тг), доля заблокированных мошеннических переводов, false positive rate, жалобы на блокировки, время реакции < 200 мс.
- Бенчмарк: 22% телефонное мошенничество, 11,2–29 млрд тг ущерба в 2025, сессионный антифрод НБРК в пилоте, мошеннических займов −41% / −77% после мер.
- Риски: сигналы на iOS ограничены (определить активный звонок можно не всегда), ПДн, конкуренция с готовыми вендорами, friction и жалобы (РФ: ×2,3).
- Сложность средняя. Уникальность средняя (тема популярная), но выигрывает объяснимое предупреждение и соответствие модели НБРК.

**E. Partner Mini-App Security Gate и onboarding**
- Демо. Портал партнёра: загружает mini-app bundle или манифест → автопроверки (поиск секретов, gitleaks-подобный; запрошенные scopes против нужных; SAST-lite; список доменов) → LLM-отчёт для партнёра «как исправить» → выдача scoped OAuth-ключа через API gateway (Kong/KrakenD или Go middleware) с rate limit и feature flag на постепенный rollout (Unleash/OpenFeature).
- KPI: время онбординга партнёра (дни → часы), доля мини-приложений с найденными секретами до публикации, число ручных часов security-ревью.
- Бенчмарк: утечки секретов в 32,8% WeChat mini-apps (RAID 2023) и 40 880 master keys (CCS 2023).
- Риски: у BCC может не быть mini-app платформы (проверить), объём работы на портал.
- Сложность средняя или высокая. Уникальность: security-by-default для экосистемы.

### Inferences
- Для жюри банка лучше всего A+B в связке («Release Guardian»: риск до релиза → копилот после релиза → C как обратная связь от клиентов). Получается один замкнутый цикл DORA-метрик, и его можно показать на одном GitLab-проекте с моками.
- D хорошо подходит, если в треке ценится безопасность. Нужно явно показать соответствие сессионному антифроду НБРК и метрику friction.
- Расчёт эффекта для питча (оценка, а не источник): если инцидентов от изменений N в месяц, ×(доля, которую поймает гейт, например 20–30%) × средняя длительность × стоимость часа. Плюс часы релиз-менеджеров на release notes и разбор.

### Gaps
- Нет публичных данных о DORA-метриках, числе инцидентов, частоте релизов и стоимости простоя у BCC. Их нужно запросить у организаторов или взять как допущения.
- Не найдено данных о feature-flag и A/B-платформах в банках Казахстана. Их стоит описывать как стандартные OSS: Unleash, GrowthBook, OpenFeature.
