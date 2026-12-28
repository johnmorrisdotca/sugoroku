import { expect, test } from "@playwright/test";
import { language, open, pageLink, serve } from "./demo.mjs";

async function watch(page) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await serve(page);
  return errors;
}
for (const path of ["/", "/builder.html"]) {
  test(`Docs follows the selected language on ${path}`, async ({ page }) => {
    const errors = await watch(page);
    await page.goto(`${path}?lang=ja&seed=42`);
    const docs = page.locator('header nav > [data-say="pageDocs"]');
    await expect(docs).toHaveText("ドキュメント");
    await expect(docs).toHaveAttribute("href", "docs/ja/index.html");
    await language(page, "en");
    await expect(docs).toHaveAttribute("href", "docs/index.html");
    await language(page, "ja");
    await (await pageLink(page, page.locator('[data-say="pageDocs"]'))).click();
    await expect(page).toHaveURL("/docs/ja/index.html");
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
    expect(errors).toEqual([]);
  });
}
test("API anchors lead through a reference and back to the native table", async ({ page }) => {
  const errors = await watch(page);
  await page.goto("/api.html");
  await expect(page.locator("h1")).toHaveText("Sugoroku API: every export");
  expect(await page.locator("article[id]").count()).toBeGreaterThan(100);
  await page.locator("#main-newGame h3 a").click();
  await expect(page.locator("h1")).toContainText("newGame");
  await expect(page.locator("main")).toContainText("settings");
  await page.locator("header .lang button.lang-opener").click();
  await page.locator('header .lang a[data-lang="ja"]').click();
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  await (await pageLink(page, page.getByRole("link", { name: "デモ", exact: true }))).click();
  await expect(page.locator("#board svg")).toBeVisible();
  expect(errors).toEqual([]);
});

test("How to play explains the game and its variants in both languages, and the footer credits the board", async ({
  page,
}) => {
  const errors = await open(page, "?lang=en&seed=42#how", { shown: false });
  const facts = page.locator("#how .fam-facts dd");
  await expect(facts).toHaveText(Array(13).fill(/[a-z]/));
  await expect(page.locator("#how-variants dt").last()).toHaveText("Tabula");
  await expect(page.locator("footer")).toContainText("this package's own work");
  await language(page, "ja");
  await expect(facts).toHaveText(Array(13).fill(/[ぁ-ん]/));
  await page.locator('[data-family-tabs] [role="tab"][href="#play"]').click();
  await expect(page.locator("#board svg")).toBeVisible();
  expect(errors).toEqual([]);
});
