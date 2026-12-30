import { expect, test } from "@playwright/test";
import { language, serve } from "./demo.mjs";

const formats = ["element", "iframe", "module", "react", "vue", "svelte", "angular", "html", "url"];
const markers = {
  element: '<script type="module" src=',
  module: "document.createElement(",
  react: "export function Example()",
  vue: "<script setup>",
  svelte: "<script>",
  angular: "@Component(",
  html: '<script type="module" src=',
};

test("the shared builder covers playable and static options and writes every host format", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await serve(page);
  await page.goto("/builder.html?lang=ja");
  const panel = page.locator("#bld-embed");
  const code = panel.locator('[part="code"]');
  await expect(page.locator("#bld-stage svg")).toBeVisible();
  await expect(page.locator("#bld-preview-title")).toHaveText("プレビュー");
  await expect(panel.locator('[part="preview"]')).toBeHidden();
  await expect(panel.locator('[part="size"]')).toBeHidden();
  await expect(panel.locator('[part="copy"]')).toHaveText("コードをコピー");
  await expect(panel.locator('[slot="actions"]')).toHaveText(["この盤へのリンクをコピー", "最初からやり直す"]);
  await expect(panel.locator('[part="note"]')).toHaveText(
    "コードには、ゲーム、表示の大きさと、初期値と異なる設定が入ります。",
  );
  await expect(panel.locator('[part="credits"]')).toContainText("MIT ライセンス");
  await expect(panel.locator('[part="docs"]')).toHaveAttribute("href", "docs/ja/index.html");
  await expect(page.locator("#bld-makers button")).toHaveCount(2);
  await expect(page.getByRole("heading", { name: "ゲームと局面の設定" })).toBeVisible();
  await expect(page.locator("#bld-groups details")).toHaveCount(0);
  for (const maker of ["board", "position"]) {
    await page.locator(`#bld-makers [data-maker="${maker}"]`).click();
    await expect(page.locator(`#bld-stage sugoroku-${maker} svg`)).toBeVisible();
    await expect(page.getByRole("heading", { name: "表示の設定" })).toBeVisible();
    await expect(page.locator("#bld-groups details")).toHaveCount(0);
    await expect(page.locator("#bld-groups [data-option]")).toHaveCount(maker === "board" ? 28 : 14);
    await expect(page.locator("#opt-size")).toBeVisible();
    await expect(panel.getByRole("tab")).toHaveText([
      "カスタム要素",
      "iframe",
      "ESモジュール",
      "React 19",
      "Vue",
      "Svelte",
      "Angular",
      "HTML",
      "iframe URL",
    ]);
    await expect(panel.locator('[part="open"]')).toHaveAttribute("href", /lang=ja/);
    let elementCode;
    for (const format of formats) {
      const tab = panel.locator(`[data-kind="${format}"]`);
      await tab.click();
      await expect(tab).toHaveAttribute("aria-selected", "true");
      await expect(page).toHaveURL(new RegExp(`&show=${format}$`));
      if (format === "iframe") {
        await expect(code).toContainText("<iframe");
      } else if (format === "url") {
        const href = await panel.locator('[part="open"]').getAttribute("href");
        await expect(code).toHaveText(`https://johnmorrisdotca.github.io/sugoroku/${href}`);
      } else {
        await expect(code).toContainText(`sugoroku-${maker}`);
        await expect(code).toContainText(markers[format]);
        if (format === "element") elementCode = await code.textContent();
        if (format === "html") expect(await code.textContent()).toBe(elementCode);
      }
    }
  }
  expect(errors).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= globalThis.innerWidth)).toBe(true);
});
test("the builder copies the latest code and setup, restores the tab and resets the choices", async ({ page }) => {
  await serve(page);
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (text) => {
          globalThis.copied = text;
        },
      },
    });
  });
  await page.goto("/builder.html?lang=ja");
  const panel = page.locator("#bld-embed");
  await expect(page.locator("#bld-stage svg")).toBeVisible();
  await language(page, "en");
  await expect(panel.getByRole("tab")).toHaveText([
    "Custom element",
    "iframe",
    "ES module",
    "React 19",
    "Vue",
    "Svelte",
    "Angular",
    "Plain HTML",
    "iframe URL",
  ]);
  await expect(panel.locator('[part="docs"]')).toHaveAttribute("href", "docs/index.html");
  await expect(panel.locator('[part="note"]')).toHaveText(
    "The code includes the game, the size and settings that differ from the defaults.",
  );
  await expect(panel.locator('[part="credits"]')).toContainText("MIT licence");
  await expect(panel.locator('[slot="actions"]')).toHaveText(["Copy a link to this board", "Start again"]);
  await panel.getByRole("tab", { name: "React 19" }).click();
  await page.locator('#opt-size [data-value="small"]').click();
  await page.locator("#opt-label").fill("My board");
  await panel.getByRole("button", { name: "Copy code" }).click();
  const code = panel.locator('[part="code"]');
  await expect(code).toContainText('label="My board"');
  await expect(code).toContainText('size="small"');
  await expect.poll(() => page.evaluate(() => globalThis.copied)).toBe(await code.textContent());
  await expect(panel.getByRole("status")).toHaveText("Copied");
  await page.locator("#bld-link").click();
  await expect(page.locator("#bld-copied")).toHaveText("The link is copied.");
  await expect.poll(() => page.evaluate(() => globalThis.copied)).toBe(page.url());
  await page.reload();
  await expect(panel.getByRole("tab", { name: "React 19" })).toHaveAttribute("aria-selected", "true");
  await expect(code).toContainText('label="My board"');
  await page.locator("#bld-reset").click();
  await expect(code).toContainText('size="medium"');
  await expect(code).not.toContainText("My board");
});
test("a seed the frame cannot use still works in element code", async ({ page }) => {
  await serve(page);
  await page.goto("/builder.html?lang=en");
  const panel = page.locator("#bld-embed");
  const code = panel.locator('[part="code"]');
  const copy = panel.locator('[part="copy"]');
  const open = panel.locator('[part="open"]');
  const seed = page.locator("#opt-seed");
  await seed.fill("match:42");
  await expect(code).toContainText('seed="match:42"');
  await expect(copy).toBeEnabled();
  await expect(open).toBeHidden();
  for (const format of ["iframe", "url"]) {
    await panel.locator(`[data-kind="${format}"]`).click();
    await expect(code).toHaveText("");
    await expect(copy).toBeDisabled();
    await expect(open).toBeHidden();
  }
  await seed.fill("match-42");
  await expect(copy).toBeEnabled();
  await expect(open).toHaveAttribute("href", /seed=match-42/);
  await expect(code).toContainText("seed=match-42");
});
test("both embed pages keep the French chosen in the builder", async ({ page }) => {
  await serve(page);
  for (const maker of ["board", "position"]) {
    await page.goto(`/builder.html?lang=en#make=${maker}&show=url`);
    await page.locator('#opt-lang [data-value="fr"]').click();
    const open = page.locator('#bld-embed [part="open"]');
    await expect(open).toHaveAttribute("href", /lang=fr/);
    await page.goto(`/${await open.getAttribute("href")}`);
    await expect(page.locator("html")).toHaveAttribute("lang", "fr");
    const board = page.locator(`sugoroku-${maker}`);
    await expect(board).toHaveAttribute("lang", "fr");
    if (maker === "position")
      await expect(board.locator("svg")).toHaveAttribute("aria-label", "Position de backgammon");
  }
});
test("a bad position cannot be copied or opened, even during an edit", async ({ page }) => {
  await serve(page);
  await page.addInitScript(() => {
    globalThis.writes = 0;
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: () => globalThis.writes++ },
    });
  });
  await page.goto("/builder.html?lang=ja#make=position&show=url");
  const panel = page.locator("#bld-embed");
  const copy = panel.locator('[part="copy"]');
  const open = panel.locator('[part="open"]');
  await expect(open).toHaveAttribute("href", /^embed\/position\/\?.*lang=ja/);
  for (const part of ["copy", "open"]) {
    const cancelled = await panel.evaluate((element, part) => {
      const field = document.getElementById("opt-position");
      const target = element.shadowRoot.querySelector(`[part="${part}"]`);
      field.value = "bad";
      field.dispatchEvent(new Event("input", { bubbles: true }));
      const click = new MouseEvent("click", { bubbles: true, composed: true, cancelable: true });
      return !target.dispatchEvent(click);
    }, part);
    expect(await page.evaluate(() => globalThis.writes)).toBe(0);
    if (part === "open") expect(cancelled).toBe(true);
    await expect(copy).toBeDisabled();
    await expect(open).toBeHidden();
    await expect(panel.locator('[part="code"]')).toHaveText("");
    await expect(page.locator("#bld-note")).not.toHaveText("");
    await page.locator("#opt-position").fill("");
    await expect(copy).toBeEnabled();
    await expect(open).toBeVisible();
    await expect(page.locator("#bld-stage sugoroku-position svg")).toBeVisible();
  }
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
    await page.locator('#bld-embed [data-kind="iframe"]').click();
    const demo = new URL(page.url());
    const article = `http://article.test:${demo.port}/`;
    const code = (await page.locator('#bld-embed [part="code"]').textContent())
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
