---
title: Vite and webpack
section: how-to
order: 22
description: Install the package and play on a board in a Vite or webpack project.
---

Install it.

```sh
npm install @johnmorrisdotca/sugoroku
```

## Vite

The page.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Sugoroku with Vite</title>
  </head>
  <body>
    <div id="board" style="max-width: 480px"></div>
    <script type="module" src="./main.ts"></script>
  </body>
</html>
```

The script.

```ts no-check
import { mountSugoroku } from "@johnmorrisdotca/sugoroku/play";

// <div id="board" style="max-width: 480px"></div>
mountSugoroku(document.getElementById("board"), {
  variant: "backgammon",
  board: "green",
  computer: { black: "strong" },
});
```

## webpack

The script makes its own box, so the page needs no HTML for it.

```js no-check
import { mountSugoroku } from "@johnmorrisdotca/sugoroku/play";

const box = document.createElement("div");
box.style.maxWidth = "480px";
document.body.append(box);
mountSugoroku(box, { variant: "backgammon", board: "green", computer: { black: "strong" } });
```

The configuration.

```js no-check
import { fileURLToPath } from "node:url";

export default {
  mode: "production",
  entry: "./src/index.js",
  output: { path: fileURLToPath(new URL("./dist", import.meta.url)), filename: "main.js" },
};
```
