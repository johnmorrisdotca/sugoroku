---
title: "文字で残すゲーム"
section: explanation
order: 11
description: "サーバーで再生する記録、シード、局面 ID を説明します。"
---

## 文字で残すゲーム

ゲームや試合は、サーバーに保存できる普通の文章の行で書きます。**規則に沿って再生**し、すべての手とダブルが認められ、得点が正しいことを確かめられます。

```text
sugoroku 1
variant backgammon
points 5
cube on
seed 2026
game 1
open 3 2
white 32: 24/21 13/11
black 41: 24/23 13/9
black doubles
white takes
white 55: 13/8(2) 6/1(2)
result … 
```

- 手番は、手番の側、**出たままの**目、標準の表記の手で書きます。`24/18 13/11`、`bar/22*`（星はヒット）、`6/off`、両方の目を1つの駒で使う `24/20/18` または `24/18`、同じ手の `13/11(2)`、何も指せない手番の `-` です。`formatPlay` が書き、`parsePlay` が合法かを確かめながら読みます。
- **`replayRecord(text)`** は `{ ok: true, match, games, current }` か `{ ok: false, line, reason }` を返します。各ゲームの結果と試合の得点は**計算し直し**、`result` の行は照合にだけ使います。途中で終わる記録は、進行中のゲームになります。
- 記録の**シード**は、目を `seededDice(seed)` に固定します。目は、ゲームが求める順（最初の振り、その後の各手番）に完全に一致する必要があるので、サーバーは与えられた目と作られた目を見分けられます。
- `GameRecorder` は遊びながら記録を書きます。遊べる盤面は自動で残します。
- すべての種類の**局面**を文字にできます（`formatPosition`、`parsePosition`）。**局面 ID**（`positionId`、`positionFromId`）は、GNU Backgammon のマニュアルが標準の盤について説明する14文字の形式です。開始局面はマニュアル自身の例 `4HPwATDgc/ABMA` で、テストで固定しています。ほかの局面での両者の並び順（手番でない側が先）は、マニュアルの説明に従います。使うのは書かれた形式だけです。まだ入れていない駒や共有の道は表せないので、Backgammon Race と Tabula では null になります。
