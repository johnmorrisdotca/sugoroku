---
title: "Theming / 見た目の設定"
section: how-to
order: 13
description: "Every colour property with its light and dark values. / すべての色のプロパティと、明暗それぞれの値です。"
---

## Colour properties / 色のプロパティ

The board is drawn in code and coloured by custom properties on `.sugoroku`; a page sets only the ones it wants different. The felt follows `--felt` if the page defines one, and the board follows the device's light or dark setting; `data-theme="light"` or `"dark"` on `<html>` (or on the board) forces one. Four of the properties, the points' two tones and the felt among them, are also set by a named `board` (`green`, `blue`, `red`, `black`, `wood`) and the checkers by a named `checkers` set (`classic`, `red-and-white`, `gold-and-blue`, `contrast`); any single colour is passed as `colours` and becomes the matching property.

盤はコードで描き、`.sugoroku` のカスタムプロパティで色を付けます。変えたいものだけを指定します。ページに `--felt` があればフェルトはその色になり、盤は端末の明暗の設定に従います。`<html>` か盤の `data-theme="light"` または `"dark"` で固定できます。2色のポイントやフェルトなど4つは名前付きの `board`（`green`、`blue`、`red`、`black`、`wood`）でも、駒は名前付きの `checkers`（`classic`、`red-and-white`、`gold-and-blue`、`contrast`）でも指定されます。個別の色は `colours` で渡すと対応するプロパティになります。

**The board** (`drawSugoroku`), custom properties on `.sugoroku`:

**盤**（`drawSugoroku`）の `.sugoroku` のカスタムプロパティ：

| Property / プロパティ | What it colours / 色を付ける場所 | Light / 明るい配色 | Dark / 暗い配色 |
| --- | --- | --- | --- |
| `--sg-frame` | the wooden frame<br>木の枠 | `#5b3a1f` | `#2b1c0e` |
| `--sg-felt` | the felt between the points<br>ポイントの間のフェルト | `var(--felt, #2f5d4a)` | `var(--felt, #1f4135)` |
| `--sg-point-a` | every other point<br>1つおきのポイント | `#e7d8b1` | `#bdad88` |
| `--sg-point-b` | the points between them<br>その間のポイント | `#8e3a2b` | `#6b2a1f` |
| `--sg-bar` | the bar<br>バー | `#4a2f19` | `#21160b` |
| `--sg-tray` | the rails and the trays<br>左右の枠とトレー | `#24493a` | `#173026` |
| `--sg-white` | the white checkers<br>白の駒 | `#f6f0df` | `#e9e3d0` |
| `--sg-white-edge` | the white checkers' edge<br>白の駒の縁 | `#b3a888` | `#9a9078` |
| `--sg-black` | the black checkers<br>黒の駒 | `#2b2724` | the same |
| `--sg-black-edge` | the black checkers' edge<br>黒の駒の縁 | `#0d0b0a` | the same |
| `--sg-number` | the numbers by the points<br>ポイントの番号 | `#e8dcc0` | `#b9ae92` |
| `--sg-selected` | the checker picked up<br>持ち上げた駒 | `#ffd23f` | the same |
| `--sg-target` | where it may go<br>行き先 | `#7fe3a1` | the same |
| `--sg-die` | a die's face<br>サイコロの面 | `#fbf8f1` | `#e9e3d0` |
| `--sg-pip` | a die's pips, and the count on a white stack<br>サイコロの目と、白の積み重ねの数 | `#1f2320` | the same |
| `--sg-cube` | the doubling cube's face<br>ダブリングキューブの面 | `#fbf8f1` | `#e9e3d0` |
| `--sg-cube-ink` | the number on the cube<br>キューブの数字 | `#1f2320` | the same |

**The playable board** (`mountSugoroku` and `<sugoroku-board>`) wears the board's properties, and six of its own on `.sugoroku-play`:

**遊べる盤面**（`mountSugoroku` と `<sugoroku-board>`）は盤のプロパティに加え、`.sugoroku-play` に独自の6つを持ちます。

| Property / プロパティ | What it colours / 色を付ける場所 | Light / 明るい配色 | Dark / 暗い配色 |
| --- | --- | --- | --- |
| `--sgp-ink` | text, and a primary button<br>文字と主なボタン | `#1f2320` | `#ece8dc` |
| `--sgp-muted` | the score line<br>得点の行 | `#62665f` | `#a09d93` |
| `--sgp-rule` | borders<br>境界線 | `#ddd6c6` | `#3a3d38` |
| `--sgp-surface` | the buttons<br>ボタン | `#fbf8f1` | `#1d201e` |
| `--sgp-accent` | the glow on the button that wants pressing<br>押すべきボタンの光 | `#b5452c` | `#ff8a6b` |
| `--sgp-good` | the result, when the game is over<br>ゲーム終了時の結果 | `#2f7a4f` | `#6fcf97` |
