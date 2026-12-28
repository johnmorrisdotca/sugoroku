import process from "node:process";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { serve } from "./demo.mjs";

const views = [
  { name: "game", path: "/?lang=en&theme=light&seed=42", ready: '#board[data-ready="true"] svg' },
  { name: "builder", path: "/builder.html?lang=en", ready: "#bld-stage svg" },
  { name: "docs", path: "/docs/index.html", ready: "main h1" },
  { name: "playable embed", path: "/embed/?lang=en&seed=42", ready: "sugoroku-board svg" },
  { name: "position embed", path: "/embed/position/?lang=en", ready: "sugoroku-position svg" },
];

test.use({ colorScheme: "light", timezoneId: "UTC" });

test.beforeEach(async ({ page }) => {
  await page.route("**/*", (route) => route.abort());
  await serve(page);
});

const tabs = [
  { name: "how to play", path: "/?lang=en&theme=light&seed=42#how", ready: "#how-facts" },
  { name: "use it", path: "/?lang=en&theme=light&seed=42#embed", ready: "#embed-panel" },
];

for (const { name, path, ready } of [...views, ...tabs]) {
  test(`${name} has no WCAG A or AA violations`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === "webkit-phone", "Scan both viewport sizes in Chromium.");
    await page.goto(path);
    await expect(page.locator(ready)).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(
      violations.map(({ id, nodes }) => ({
        id,
        nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
      })),
    ).toEqual([]);
  });
}

for (const { name, path, ready } of views.slice(0, 3)) {
  test(`${name} matches its screenshot`, async ({ page }, testInfo) => {
    test.skip(
      testInfo.project.name !== "chromium-desk" || process.platform !== "linux" || process.arch !== "x64",
      "Baselines use the Linux x64 Chromium desktop image used in CI.",
    );
    await page.goto(path);
    await expect(page.locator(ready)).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(`${name}.png`, { animations: "disabled", caret: "hide" });
  });
}
