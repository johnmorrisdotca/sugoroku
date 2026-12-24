---
title: Vite と webpack
section: how-to
order: 22
description: パッケージをインストールして、Vite や webpack のプロジェクトで盤を使います。
---

インストールします。

```sh
npm install @johnmorrisdotca/sugoroku
```

## Vite

HTML ファイルです。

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

スクリプトです。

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

盤を入れる要素はスクリプトで作るので、HTML に書いておく必要はありません。

```js no-check
import { mountSugoroku } from "@johnmorrisdotca/sugoroku/play";

const box = document.createElement("div");
box.style.maxWidth = "480px";
document.body.append(box);
mountSugoroku(box, { variant: "backgammon", board: "green", computer: { black: "strong" } });
```

設定ファイルです。

```js no-check
import { fileURLToPath } from "node:url";

export default {
  mode: "production",
  entry: "./src/index.js",
  output: { path: fileURLToPath(new URL("./dist", import.meta.url)), filename: "main.js" },
};
```
