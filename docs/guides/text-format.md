---
title: "Games as text / 文字で残すゲーム"
section: explanation
order: 11
description: "Records that a server replays, seeds and position IDs. / サーバーで再生する記録、シード、局面 ID を説明します。"
---

## Games as text / 文字で残すゲーム

A game, or a match, is written as plain lines that a server can store, and **replayed against
the rules** to be sure every move was legal, every double allowed and every score right.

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

- A turn is the side, the dice **as thrown**, and the play in standard notation: `24/18
  13/11`, `bar/22*` (a star for a hit), `6/off`, a checker that plays both dice as `24/20/18`
  or as `24/18`, equal moves as `13/11(2)`, and `-` for a turn in which nothing could be
  played. `formatPlay` writes it and `parsePlay` reads it back, checking it is legal.
  <br>手番は、手番の側、**出たままの**目、標準の表記の手で書きます。`24/18 13/11`、`bar/22*`（星はヒット）、`6/off`、両方の目を1つの駒で使う `24/20/18` または `24/18`、同じ手の `13/11(2)`、何も指せない手番の `-` です。`formatPlay` が書き、`parsePlay` が合法かを確かめながら読みます。
- **`replayRecord(text)`** gives `{ ok: true, match, games, current }` or `{ ok: false, line,
  reason }`: every game's result and the match's score are *worked out*, and a `result` line
  is only checked against them. A record that ends part way replays to a game in play.
  <br>**`replayRecord(text)`** は `{ ok: true, match, games, current }` か `{ ok: false, line, reason }` を返します。各ゲームの結果と試合の得点は**計算し直し**、`result` の行は照合にだけ使います。途中で終わる記録は、進行中のゲームになります。
- **A seed** in the record holds the dice to `seededDice(seed)`: the dice must be exactly
  those, in the order the game asks for them (the opening throw, then each roll), so a
  server can tell dice the game was given from dice somebody made up.
  <br>記録の**シード**は、目を `seededDice(seed)` に固定します。目は、ゲームが求める順（最初の振り、その後の各手番）に完全に一致する必要があるので、サーバーは与えられた目と作られた目を見分けられます。
- `GameRecorder` writes a record as a game is played; the playable board keeps one for you.
  <br>`GameRecorder` は遊びながら記録を書きます。遊べる盤面は自動で残します。
- **Positions** as text for any variant (`formatPosition`, `parsePosition`), and **position
  IDs** (`positionId`, `positionFromId`) in the 14-character form that the GNU Backgammon
  manual describes for the standard board: its starting position is `4HPwATDgc/ABMA`, the
  manual's own example, and the test holds it to that; the order of the two sides in other
  positions (the side not on roll first) follows the manual's description. Only the written format is used. An ID cannot hold checkers yet to enter or tracks that are
  shared, so it is null for Backgammon Race and Tabula.
  <br>すべての種類の**局面**を文字にできます（`formatPosition`、`parsePosition`）。**局面 ID**（`positionId`、`positionFromId`）は、GNU Backgammon のマニュアルが標準の盤について説明する14文字の形式です。開始局面はマニュアル自身の例 `4HPwATDgc/ABMA` で、テストで固定しています。ほかの局面での両者の並び順（手番でない側が先）は、マニュアルの説明に従います。使うのは書かれた形式だけです。まだ入れていない駒や共有の道は表せないので、Backgammon Race と Tabula では null になります。
