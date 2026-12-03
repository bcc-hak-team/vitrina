// Browser checks for the demo. Run: go run . & then
//   npx -y -p playwright@1.58 node scripts/browser-check.cjs   (or NODE_PATH=<dir with playwright> node ...)
// Screenshots go to docs/screens/. Exits 1 on the first failed check.
const { chromium } = require("playwright");
const BASE = process.env.BASE || "http://localhost:8080";
const OUT = __dirname + "/../docs/screens/";
let n = 0;
const ok = (cond, msg) => { if (!cond) throw new Error("FAIL: " + msg); console.log("ok", ++n, msg); };

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 860 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  const shot = async name => { await page.waitForTimeout(400); await page.screenshot({ path: OUT + name + ".png" }); };
  const client = async id => { await page.click(`#clients button[data-id="${id}"]`); await page.waitForSelector("#offers .offer, #offers .empty, #offers .error"); };

  await page.goto(BASE);
  await page.waitForSelector("#clients button");
  await page.click("#reset");

  // Path 1: c1 insurance, manual form, AI off
  await client("c1");
  ok(await page.locator("#offers .offer").count() === 1, "c1 sees one offer");
  await shot("01-c1-offer");
  await page.click("#offers [data-open]");
  await page.waitForSelector("dialog[open] #tripText");
  await page.fill("#tripText", "летим вдвоём в Стамбул с 20 по 27 декабря");
  await page.click("#fill");
  await page.waitForSelector("#src:not([hidden])");
  ok((await page.textContent("#src")).includes("AI не подключён"), "no model: honest status, manual fill");
  await page.click("#tripForm [type=submit]");
  ok((await page.textContent("#formErr")).includes("Страна"), "empty form is rejected client-side");
  await page.selectOption("#country", "TR");
  await page.fill("#start", "2026-12-20");
  await page.fill("#end", "2026-12-27");
  await page.fill("#trav", "2");
  await shot("02-c1-form");
  await page.click("#tripForm [type=submit]");
  await page.waitForSelector("dialog .result");
  const res = await page.textContent("dialog .result");
  ok(/D-\d+/.test(res) && res.includes("Полис не оформлен"), "draft shown, no fake 'policy issued'");
  await shot("03-c1-result");
  await page.click("dialog .result ~ .actions-row [data-close]");
  await page.waitForSelector("#offers .empty");
  ok(await page.locator("#drafts .draft").count() === 1, "offer gone, draft listed");
  await page.reload(); await page.waitForSelector("#clients button"); await client("c1");
  ok(await page.locator("#drafts .draft").count() === 1, "draft survives reload");

  // Path 2: c3 TravelCard estimate and confirm step
  await client("c3");
  await page.click("#offers [data-open]");
  await page.waitForSelector("dialog[open] table");
  ok((await page.textContent("dialog tfoot")).includes("8"), "estimate table with total");
  await shot("04-c3-estimate");
  await page.click("#tcApply");
  await page.click("#tcBack");
  ok(await page.locator("#tcApply").count() === 1, "back returns to estimate");
  await page.click("#tcApply"); await page.click("#tcYes");
  await page.waitForSelector("dialog .result");
  ok((await page.textContent("dialog .result")).includes("Карта не выпущена"), "TravelCard draft is honest");
  await page.keyboard.press("Escape");
  await page.waitForSelector("dialog:not([open])", { state: "attached" });
  ok(!(await page.locator("dialog[open]").count()), "Esc closes the sheet");

  // No offer
  await client("c7");
  ok(await page.locator("#offers .empty").count() === 1, "c7: deliberate empty state");
  ok((await page.textContent("#debug")).includes("Не показано"), "jury panel explains rejections");
  await shot("05-c7-empty");

  // Hide / unhide
  await client("c6");
  ok(await page.locator("#offers .empty").count() === 1, "c6: seed-hidden insurance not shown");
  await page.click("#debug [data-unhide]");
  await page.waitForSelector("#offers .offer");
  ok(true, "unhide from jury panel brings offer back");
  await page.click("#offers [data-hide]");
  await page.waitForSelector("#toast:not([hidden])");
  await page.waitForSelector("#offers .empty");
  await page.click("#toast button");
  await page.waitForSelector("#offers .offer");
  ok(true, "hide + undo works");
  await page.reload(); await page.waitForSelector("#clients button"); await client("c6");
  ok(await page.locator("#offers .offer").count() === 1, "hide state survives reload");

  // KK
  await client("c2");
  await page.click('[data-lang="kk"]');
  await page.waitForFunction(() => document.documentElement.lang === "kk" && document.querySelector("#offers .offer"));
  ok((await page.textContent("h2")).includes("Сізге"), "KK labels");
  await shot("06-c2-kk");

  // API error and recovery
  await page.route("**/api/clients/*/home*", r => r.fulfill({ status: 500, body: "{}" }));
  await page.click('[data-lang="ru"]');
  await page.waitForSelector("#offers .error");
  await shot("07-api-error");
  await page.unroute("**/api/clients/*/home*");
  await page.click("#retry");
  await page.waitForSelector("#offers .offer");
  ok(true, "API 500 shows error card, retry recovers");

  // Recap 2026 stories: c2 has trips, a "missed" hook and an offer at the end
  await client("c2");
  await page.click("#recapBtn");
  await page.waitForSelector("#story:not([hidden]) .slide .big");
  await shot("10-recap-intro");
  const total = await page.locator("#bars span").count();
  ok(total >= 5, `recap has ${total} slides`);
  for (let k = 1; k < total; k++) await page.click("#storyNext");
  await page.waitForSelector("#recapShare");
  const share = await page.textContent("#shareCard");
  ok(!/₸|\d[\d\s]{3,}\d|Magnum|Hotel/.test(share.replace("2026", "")), "share card has no amounts or merchants");
  await shot("11-recap-final");
  await page.keyboard.press("Escape");
  ok(await page.locator("#story").isHidden(), "Esc closes recap");
  await page.click("#recapBtn");
  await page.waitForSelector("#story:not([hidden])");
  for (let k = 1; k < total; k++) await page.keyboard.press("ArrowRight");
  await page.click("#recapCta");
  await page.waitForSelector("dialog[open]");
  ok(await page.locator("#story").isHidden(), "recap CTA opens the offer sheet");
  await page.click("dialog [data-close]");
  await client("c7");
  await page.click("#recapBtn");
  await page.waitForSelector("#story:not([hidden])");
  for (let k = 0; k < 8; k++) await page.keyboard.press("ArrowRight");
  ok(await page.locator("#recapCta").count() === 0, "c7 recap ends without an offer");
  await page.click("#storyClose");

  // Every visible button does something (has a handler or is a submit/close)
  const dead = await page.$$eval("button", bs => bs.filter(b => b.offsetParent && !b.onclick && b.type !== "submit" && !b.hasAttribute("data-close")).map(b => b.outerHTML.slice(0, 80)));
  ok(dead.length === 0, "no dead buttons " + dead.join(" "));

  // Mobile
  await page.setViewportSize({ width: 390, height: 844 });
  await client("c2");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  ok(!overflow, "mobile: no horizontal scroll");
  ok(await page.evaluate(() => scrollY === 0), "mobile: picking a client scrolls to the phone");
  await shot("08-mobile");
  await page.click("#offers [data-open]");
  await page.waitForSelector("dialog[open]");
  await shot("09-mobile-sheet");

  ok(errors.length === 0, "no JS errors " + errors.join("; "));
  await browser.close();
  console.log(`all ${n} checks passed`);
})().catch(e => { console.error(e.message); process.exit(1); });
