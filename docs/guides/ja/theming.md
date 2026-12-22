---
title: "見た目の設定"
section: how-to
order: 13
description: "すべての色のプロパティと、明暗それぞれの値です。"
---

## 色のプロパティ

盤はコードで描き、`.sugoroku` のカスタムプロパティで色を付けます。変えたいものだけを指定します。ページに `--felt` があればフェルトはその色になり、盤は端末の明暗の設定に従います。`<html>` か盤の `data-theme="light"` または `"dark"` で固定できます。2色のポイントやフェルトなど4つは名前付きの `board`（`green`、`blue`、`red`、`black`、`wood`）でも、駒は名前付きの `checkers`（`classic`、`red-and-white`、`gold-and-blue`、`contrast`）でも指定されます。個別の色は `colours` で渡すと対応するプロパティになります。

**盤**（`drawSugoroku`）の `.sugoroku` のカスタムプロパティ：

| プロパティ | 色を付ける場所 | 明るい配色 | 暗い配色 |
| --- | --- | --- | --- |
| `--sg-frame` | 木の枠 | `#5b3a1f` | `#2b1c0e` |
| `--sg-felt` | ポイントの間のフェルト | `var(--felt, #2f5d4a)` | `var(--felt, #1f4135)` |
| `--sg-point-a` | 1つおきのポイント | `#e7d8b1` | `#bdad88` |
| `--sg-point-b` | その間のポイント | `#8e3a2b` | `#6b2a1f` |
| `--sg-bar` | バー | `#4a2f19` | `#21160b` |
| `--sg-tray` | 左右の枠とトレー | `#24493a` | `#173026` |
| `--sg-white` | 白の駒 | `#f6f0df` | `#e9e3d0` |
| `--sg-white-edge` | 白の駒の縁 | `#b3a888` | `#9a9078` |
| `--sg-black` | 黒の駒 | `#2b2724` | the same |
| `--sg-black-edge` | 黒の駒の縁 | `#0d0b0a` | the same |
| `--sg-number` | ポイントの番号 | `#e8dcc0` | `#b9ae92` |
| `--sg-selected` | 持ち上げた駒 | `#ffd23f` | the same |
| `--sg-target` | 行き先 | `#7fe3a1` | the same |
| `--sg-die` | サイコロの面 | `#fbf8f1` | `#e9e3d0` |
| `--sg-pip` | サイコロの目と、白の積み重ねの数 | `#1f2320` | the same |
| `--sg-cube` | ダブリングキューブの面 | `#fbf8f1` | `#e9e3d0` |
| `--sg-cube-ink` | キューブの数字 | `#1f2320` | the same |

**遊べる盤面**（`mountSugoroku` と `<sugoroku-board>`）は盤のプロパティに加え、`.sugoroku-play` に独自の6つを持ちます。

| プロパティ | 色を付ける場所 | 明るい配色 | 暗い配色 |
| --- | --- | --- | --- |
| `--sgp-ink` | 文字と主なボタン | `#1f2320` | `#ece8dc` |
| `--sgp-muted` | 得点の行 | `#62665f` | `#a09d93` |
| `--sgp-rule` | 境界線 | `#ddd6c6` | `#3a3d38` |
| `--sgp-surface` | ボタン | `#fbf8f1` | `#1d201e` |
| `--sgp-accent` | 押すべきボタンの光 | `#b5452c` | `#ff8a6b` |
| `--sgp-good` | ゲーム終了時の結果 | `#2f7a4f` | `#6fcf97` |
