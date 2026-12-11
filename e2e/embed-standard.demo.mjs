import { expect, test } from "@playwright/test";
import { serve } from "./demo.mjs";

test("the shared builder covers playable and static options and writes every host format", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await serve(page);
  await page.goto("/builder.html?lang=ja");
  await expect(page.locator("#bld-stage svg")).toBeVisible();
  await expect(page.locator("#bld-preview-title")).toHaveText("プレビュー");
  await expect(page.locator("#bld-copy")).toHaveText("コードをコピー");
  await expect(page.getByRole("heading", { name: "ゲームと局面の設定" })).toBeVisible();
  await expect(page.locator("#bld-groups details")).toHaveCount(0);
  for (const maker of ["board", "position"]) {
    await page.locator(`#bld-makers [data-maker="${maker}"]`).click();
    await expect(page.locator(`#bld-stage sugoroku-${maker} svg`)).toBeVisible();
    await expect(page.getByRole("heading", { name: "表示の設定" })).toBeVisible();
    await expect(page.locator("#bld-groups details")).toHaveCount(0);
    for (const format of ["element", "iframe", "module", "react", "vue", "svelte", "angular", "html", "url"]) {
      await page.locator(`#bld-formats [data-format="${format}"]`).click();
      await expect(page.locator("#bld-code")).not.toHaveText("");
    }
  }
  expect(errors).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= globalThis.innerWidth)).toBe(true);
});
test("the playable board preserves native actions and callback changes preserve play", async ({ page }) => {
  await serve(page);
  await page.goto("/embed/?dice=host&size=small&label=Mine&theme=dark");
  const board = page.locator("sugoroku-board");
  await expect(board.locator("svg")).toBeVisible();
  const result = await board.evaluate((element) => {
    element.roll([5, 2]);
    const mount = element.mount;
    const game = element.game;
    let called = false;
    element.options = {
      onMove: () => {
        called = true;
      },
    };
    const same = element.mount === mount && element.game === game;
    const moved = element.move(13, 8);
    element.beaver = false;
    return {
      same,
      moved,
      called,
      beaver: typeof element.beaver,
      alias: element.getAttribute("beaver"),
      game: typeof element.game,
      match: typeof element.match,
      record: typeof element.record,
    };
  });
  expect(result).toEqual({
    same: true,
    moved: true,
    called: true,
    beaver: "function",
    alias: "false",
    game: "object",
    match: "object",
    record: "function",
  });
  await expect(board).toHaveAttribute("aria-label", "Mine");
});
test("position IDs and JSON positions reproduce the native position for every variant", async ({ page }) => {
  await serve(page);
  await page.goto("/embed/position/?position=4HPwATDgc%2FABMA&turn=white&size=small");
  await expect(page.locator("svg")).toBeVisible();
  const result = await page.locator("sugoroku-position").evaluate(async (element) => {
    const { startPosition, VARIANTS, VARIANT_KEYS } = await import("../../dist/index.js");
    const first = { actual: element.value, expected: startPosition(VARIANTS.backgammon) };
    const positions = [];
    let count = 0;
    for (const variant of VARIANT_KEYS) {
      element.variant = variant;
      element.position = startPosition(VARIANTS[variant]);
      positions.push({ actual: element.value, expected: startPosition(VARIANTS[variant]) });
      if (element.querySelector("svg")) count++;
    }
    return { first, positions, count, expected: VARIANT_KEYS.length };
  });
  expect(result.first.actual).toEqual(result.first.expected);
  for (const position of result.positions) expect(position.actual).toEqual(position.expected);
  expect(result.count).toBe(result.expected);
});
test("static and playable events compose across shadow roots with JSON-safe detail", async ({ page }) => {
  await serve(page);
  await page.goto("/embed/");
  await expect(page.locator("svg")).toBeVisible();
  const result = await page.evaluate(async () => {
    const { defineBoard, definePosition } = await import("../dist/element.js");
    defineBoard("article-backgammon");
    definePosition("article-position");
    definePosition("article-position");
    const host = document.createElement("div");
    const shadow = host.attachShadow({ mode: "open" });
    document.body.append(host);
    const board = document.createElement("article-backgammon");
    board.dice = "host";
    board.theme = "dark";
    board.size = "small";
    shadow.append(board);
    const heard = new Promise((resolve) =>
      document.addEventListener(
        "sugoroku-roll",
        (event) =>
          resolve({
            composed: event.composed,
            bubbles: event.bubbles,
            detail: JSON.parse(JSON.stringify(event.detail)),
          }),
        { once: true },
      ),
    );
    board.roll([5, 2]);
    const roll = await heard;
    const position = document.createElement("article-position");
    position.size = "small";
    position.theme = "light";
    shadow.append(position);
    const changed = new Promise((resolve) =>
      document.addEventListener(
        "sugoroku-change",
        (event) =>
          resolve({
            composed: event.composed,
            bubbles: event.bubbles,
            detail: JSON.parse(JSON.stringify(event.detail)),
          }),
        { once: true },
      ),
    );
    position.position = "4HPwATDgc/ABMA";
    return {
      roll,
      change: await changed,
      style: shadow.querySelector("style[data-sugoroku-embed-style]") !== null,
      svg: shadow.querySelectorAll("svg").length,
    };
  });
  expect(result.roll).toMatchObject({ composed: true, bubbles: true, detail: { dice: [5, 2] } });
  expect(result.change).toMatchObject({ composed: true, bubbles: true, detail: { variant: "backgammon" } });
  expect(result.style).toBe(true);
  expect(result.svg).toBe(2);
});
for (const maker of ["board", "position"])
  test(`copied ${maker} iframe forwards detail and fits a phone`, async ({ page }) => {
    await serve(page);
    await page.goto("/builder.html?lang=en");
    await expect(page.locator("#bld-stage svg")).toBeVisible();
    await page.locator(`#bld-makers [data-maker="${maker}"]`).click();
    await page.locator('#bld-formats [data-format="iframe"]').click();
    const demo = new URL(page.url());
    const article = `http://article.test:${demo.port}/`;
    const code = (await page.locator("#bld-code").textContent())
      .replaceAll("https://johnmorrisdotca.github.io/sugoroku/", `${demo.origin}/`)
      .replace('loading="lazy"', "");
    await page.route(article, (route) =>
      route.fulfill({
        contentType: "text/html",
        body: `<style>body{margin:0;width:320px}</style><script>window.messages=[];addEventListener('message',e=>messages.push(e.data));</script>${code}`,
      }),
    );
    await page.goto(article);
    await expect(page.frameLocator("iframe").locator("svg")).toBeVisible();
    await expect
      .poll(() => page.evaluate(() => globalThis.messages.some((m) => m.type === "sugoroku-load")))
      .toBe(true);
    const frame = page.frames().find((f) => f.url().startsWith(`${demo.origin}/embed/`));
    expect(
      await frame.evaluate(
        () =>
          document.documentElement.scrollHeight <= globalThis.innerHeight &&
          document.documentElement.scrollWidth <= globalThis.innerWidth &&
          globalThis.localStorage.length === 0,
      ),
    ).toBe(true);
  });
test("malformed rules and positions are ignored while labels remain plain text", async ({ page }) => {
  await serve(page);
  await page.goto("/embed/?variant=bad&points=-1&jacoby=true&cube=false&width=Infinity&label=%3Cimg%3E");
  await expect(page.locator("svg")).toBeVisible();
  const board = page.locator("sugoroku-board");
  for (const name of ["variant", "points", "jacoby", "cube", "width"])
    await expect(board).not.toHaveAttribute(name, /.*/);
  await expect(board).toHaveAttribute("aria-label", "<img>");
  expect(await board.locator("img").count()).toBe(0);
  await page.goto("/embed/position/?position=%7Bbad%7D&turn=bad&theme=bad");
  await expect(page.locator("svg")).toBeVisible();
  for (const name of ["position", "turn", "theme"])
    await expect(page.locator("sugoroku-position")).not.toHaveAttribute(name, /.*/);
});
