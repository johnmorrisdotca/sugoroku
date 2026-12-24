import { expect, test } from "@playwright/test";

import { frameHeight } from "../demo/snippets.js";
import { at, language, noSidewaysScroll, open, serve, tap } from "./demo.mjs";

const code = (page) => page.locator("#embed-panel pre").first();

test("Put it in your page follows the game on the page and the board colour, in either language", async ({ page }) => {
  const errors = await open(page, "?lang=en&seed=42");
  await tap(page, `${at("variants")} button[data-value="hypergammon"]`);
  await expect(page.locator("#embed-panel sugoroku-board")).toHaveAttribute("variant", "hypergammon");
  await expect(code(page)).toContainText('variant="hypergammon"');
  await tap(page, '#embed-board button[data-value="wood"]');
  await expect(code(page)).toContainText('board="wood"');
  await expect(page.locator(".embed-options .fam-row").last().locator("#embed-size")).toHaveCount(1);
  await tap(page, '#embed-size button[data-value="320"]');
  await expect(code(page)).toContainText('width="320"');
  await expect(page.locator("#put-title")).toHaveText("Put it in your page");
  await language(page, "ja");
  await expect(page.locator("#put-title")).toHaveText("自分のページに入れる");
  await expect(page.locator("#embed-board-label")).toHaveText("盤の色");
  await noSidewaysScroll(page);
  expect(errors).toEqual([]);
});

for (const width of [320, 480, 640]) {
  test(`the frame the code names, ${width} px wide, shows the whole board and its credit`, async ({ page }) => {
    await serve(page);
    await page.setViewportSize({ width, height: frameHeight(width) });
    for (const lang of ["en", "ja"]) {
      await page.goto(`/embed/?variant=backgammon&board=green&black=strong&width=${width}&lang=${lang}`);
      await expect(page.locator("sugoroku-board svg.sugoroku")).toBeVisible();
      const credit = page.locator("kazoku-page-credits");
      await expect(credit).toContainText("Sugoroku");
      const board = await page.locator("sugoroku-board").boundingBox();
      const line = await credit.boundingBox();
      expect(board.y).toBeGreaterThanOrEqual(0);
      expect(board.y + board.height).toBeLessThanOrEqual(line.y + 1);
      expect(line.y + line.height).toBeLessThanOrEqual(frameHeight(width));
    }
  });
}
