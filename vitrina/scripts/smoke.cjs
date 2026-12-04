// Optional browser check: PLAYWRIGHT_MODULE=/path/to/playwright node scripts/smoke.cjs
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const output = process.env.QA_OUTPUT || "/tmp/bcc-moments-qa";
const baseURL = process.env.DEMO_URL || "http://127.0.0.1:8080";
fs.mkdirSync(output, { recursive: true });
(async () => {
  const browser = await chromium.launch({
    headless: true,
    channel: process.env.BROWSER_CHANNEL || "chrome",
  });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const reports = [];
  const check = async (name, fn) => {
    await fn();
    reports.push({ name, status: "PASS" });
    console.log("PASS", name);
  };
  try {
    await page.goto(baseURL);
    await page.getByRole("heading", { name: "Привет, Айгерим" }).waitFor();
    await check("Travel signal explains uncertainty", async () => {
      await page.getByText("Почему я это вижу?", { exact: true }).click();
      assert.match(
        await page.locator(".why").innerText(),
        /не знаем, для кого билет/,
      );
      await page.screenshot({
        animations: "disabled",
        path: path.join(output, "desktop.png"),
        fullPage: true,
      });
    });
    await check(
      "Family trip, invalid dates, review, draft and download",
      async () => {
        await page
          .getByRole("button", { name: "Подготовиться к поездке" })
          .click();
        await page.getByRole("checkbox", { name: /Еду с детьми/ }).check();
        await page.getByRole("button", { name: "Собрать мой план" }).click();
        await page
          .getByRole("checkbox", {
            name: "Подготовьте документы детей",
            exact: true,
          })
          .waitFor();
        await page
          .getByRole("button", { name: "Подготовить заявку на страховку" })
          .click();
        await page.getByLabel("Куда едете?").selectOption("TR");
        await page.getByLabel("Дата начала").fill("2026-12-10");
        await page.getByLabel("Дата окончания").fill("2026-12-09");
        await page.getByRole("button", { name: "Проверить данные" }).click();
        assert.match(
          await page.locator("#form-error").innerText(),
          /Выберите даты/,
        );
        await page.getByLabel("Дата окончания").fill("2026-12-17");
        await page.getByRole("button", { name: "Проверить данные" }).click();
        await page.getByLabel("Подтверждаю детали поездки").check();
        await page.getByRole("button", { name: "Сохранить черновик" }).click();
        await page
          .getByRole("heading", { name: "К поездке на шаг ближе" })
          .waitFor();
        await page.screenshot({
          animations: "disabled",
          path: path.join(output, "completed.png"),
        });
        const pendingDownload = page.waitForEvent("download");
        await page.getByRole("button", { name: "Скачать черновик" }).click();
        const download = await pendingDownload;
        await download.saveAs(path.join(output, download.suggestedFilename()));
        assert.match(
          fs.readFileSync(
            path.join(output, download.suggestedFilename()),
            "utf8",
          ),
          /Турция/,
        );
        await page.getByRole("button", { name: "На главную" }).click();
        await page.reload();
        await page
          .getByRole("heading", { name: "План поездки готов" })
          .waitFor();
        assert.equal(
          await page
            .locator("#funnel b")
            .allTextContents()
            .then((x) => x.join(",")),
          "01,01,01",
        );
      },
    );
    await check(
      "Dismissal persists after reload; ordinary profile stays quiet",
      async () => {
        await page.locator("#reset").click();
        await page
          .getByRole("button", { name: "Не сейчас", exact: true })
          .click();
        await page.getByRole("heading", { name: "Подсказка скрыта" }).waitFor();
        await page.reload();
        await page.getByRole("heading", { name: "Подсказка скрыта" }).waitFor();
        await page.locator('[data-client="c2"]').click();
        await page.getByRole("heading", { name: "Всё спокойно" }).waitFor();
        assert.equal(await page.locator('[data-action="start"]').count(), 0);
      },
    );
    await check("Network failure is recoverable", async () => {
      await page.locator('[data-client="c1"]').click();
      await page.getByRole("heading", { name: "Подсказка скрыта" }).waitFor();
      await page.locator("#reset").click();
      await page
        .getByRole("button", { name: "Подготовиться к поездке" })
        .click();
      await page.route("**/clients/c1/plan", (route) => route.abort());
      await page.getByRole("button", { name: "Собрать мой план" }).click();
      await page
        .getByText(
          "Не удалось выполнить действие. Проверьте подключение и попробуйте ещё раз.",
          { exact: true },
        )
        .waitFor();
      await page.unroute("**/clients/c1/plan");
      await page.getByRole("checkbox", { name: /Страховка уже есть/ }).check();
      await page.getByRole("button", { name: "Собрать мой план" }).click();
      await page
        .getByRole("checkbox", {
          name: "Проверьте действующий полис",
          exact: true,
        })
        .waitFor();
      assert.equal(
        await page
          .getByRole("button", { name: "Подготовить заявку на страховку" })
          .count(),
        0,
      );
      await page.getByRole("button", { name: "Готово" }).click();
    });
    await check(
      "Kazakh journey and mobile layouts at 390px and 320px",
      async () => {
        await page.locator('[data-lang="kk"]').click();
        await page.locator('[data-client="c4"]').click();
        await page.getByRole("heading", { name: "Сәлем, Асель" }).waitFor();
        for (const width of [390, 320]) {
          await page.setViewportSize({ width, height: 844 });
          assert.equal(
            await page.evaluate(
              () => document.documentElement.scrollWidth > innerWidth,
            ),
            false,
            "page horizontal overflow",
          );
        }
        await page.setViewportSize({ width: 390, height: 844 });
        await page.screenshot({
          animations: "disabled",
          path: path.join(output, "mobile-kk.png"),
          fullPage: true,
        });
        await page.getByRole("button", { name: "Сапарға дайындалу" }).click();
        await page
          .getByRole("checkbox", { name: /Балалармен барамын/ })
          .check();
        await page.getByRole("button", { name: "Жоспарымды құру" }).click();
        await page
          .getByRole("checkbox", {
            name: "Балалардың құжаттарын дайындаңыз",
            exact: true,
          })
          .waitFor();
        await page
          .getByRole("button", { name: "Сақтандыру өтінімін дайындау" })
          .click();
        for (const width of [390, 320]) {
          await page.setViewportSize({ width, height: 844 });
          const overflow = await page
            .locator("dialog")
            .evaluate((el) => el.scrollWidth > el.clientWidth);
          assert.equal(overflow, false, "dialog horizontal overflow");
        }
        await page.setViewportSize({ width: 390, height: 844 });
        await page.screenshot({
          animations: "disabled",
          path: path.join(output, "mobile-form.png"),
        });
      },
    );
    assert.deepEqual(errors, [], "uncaught browser errors");
    fs.writeFileSync(
      path.join(output, "results.json"),
      JSON.stringify(reports, null, 2),
    );
  } catch (error) {
    await page.screenshot({
      animations: "disabled",
      path: path.join(output, "failure.png"),
      fullPage: true,
    });
    throw error;
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
