---
title: "Variants and rules / 種類とルール"
section: explanation
order: 10
description: "The seven variants, how a turn is made, match play and the cube. / 7種類のゲーム、手番の進め方、試合とキューブを説明します。"
---

## The variants / ゲームの種類

Each is a row of settings: how many checkers, where they start, how many dice, how doubles
play, which way each side goes round, what wins. The engine reads the row and never the
variant's name.

それぞれは設定の行です。駒の数と開始位置、サイコロの数、ゾロ目の扱い、各側が回る向き、勝ちの条件を持ちます。エンジンは種類の名前ではなく、この行を読みます。

| Variant (`key`) / 種類 | The game / ゲーム |
| --- | --- |
| `backgammon` | The classic: fifteen checkers each, two dice, bear off first.<br>標準のゲームです。各15個の駒とサイコロ2つで、先にすべて上がると勝ちです。 |
| `backgammon-race` | All fifteen checkers start off the board, on the bar, and are entered with the dice as the game goes. Hits still happen.<br>15個の駒はすべて盤の外のバーから始まり、ゲームを進めながらサイコロで盤に入れます。ヒットもあります。 |
| `anti-backgammon` | The same board played to lose: whoever bears off every checker first loses. A game of 500 turns each is a draw.<br>同じ盤で負けを目指します。先にすべての駒を上がった側の負けです。各500手番で引き分けです。 |
| `nackgammon` | Four back checkers each instead of two, for a longer game.<br>後ろの駒が各2個ではなく4個で、ゲームが長くなります。 |
| `long-gammon` | All fifteen checkers start on the 24-point.<br>15個の駒がすべて24ポイントから始まります。 |
| `hypergammon` | Three checkers each, on the 24, 23 and 22 points.<br>各3個の駒が、24、23、22ポイントから始まります。 |
| `tabula` | The Roman game: three dice, no special doubles, both sides entering the same way round the same track.<br>古代ローマのゲームです。サイコロは3つでゾロ目の特例はなく、両者が同じ向きに同じ道を進みます。 |

On top of a variant go the rules a name adds: the match length, the cube, the Crawford rule,
gammons. The names the two sites printed are `PRESETS` (`presetByName("Pro Backgammon-9")`),
each a variant with its rules. How every name was read, with the pages it was read from and
where those were unclear, is in [docs/VARIANTS.md](../VARIANTS.md).

種類の上に、名前が加える規則（試合の長さ、キューブ、クロフォード規則、ギャモン）が乗ります。2つのサイトが掲げた名前は `PRESETS`（`presetByName("Pro Backgammon-9")`）で、それぞれ種類と規則の組です。各名前の読み方、参照したページ、はっきりしなかった点は [docs/VARIANTS.md](../VARIANTS.md) にあります。

```ts
import { PRESETS, presetByName, settingsFor, VARIANTS } from "@johnmorrisdotca/sugoroku";

presetByName("Nackgammon (5 Point)");    // { key: "nackgammon-5", variant: "nackgammon", rules: { points: 5, cube: true, … } }
settingsFor("hypergammon", { points: 3, cube: true, gammons: true });   // a variant and its rules, checked
VARIANTS.tabula.dice;                    // 3
```

## The rules / ルール

A position is plain data: for each side, how many checkers stand on each of its own points
(own point 1 is the one nearest bearing off, 24 the farthest, whichever way the board is
drawn), on the bar, still to enter, and borne off. Nothing is ever changed: every function
returns a new value.

局面はただのデータです。各側について、自分から見た各ポイント（1は上がりに最も近く、24は最も遠い位置で、盤の描き方には関係ありません）の駒の数、バーの上、まだ入れていない駒、上がった駒の数を持ちます。値は書き換えず、どの関数も新しい値を返します。

- **A turn.** `legalPlays(spec, position, side, roll)` is every different turn the rules
  allow: both dice if both can be played, otherwise the larger if only one can, doubles four
  times, entry from the bar first, hitting, blots, and bearing off by the exact die or, with
  nothing on a higher point, a larger one. It is held to a plain brute-force search on
  thousands of positions of every variant.
  <br>**手番**。`legalPlays(spec, position, side, roll)` は規則で認められる手番の指し方をすべて返します。両方の目を使えるなら両方、片方だけなら大きい目を使い、ゾロ目は4回、まずバーからの復帰、ヒット、ブロット、ちょうどの目での上がり（それより後ろに駒がなければ大きい目でも可）を扱います。どの種類も数千の局面で単純な総当たり探索と照らし合わせています。
- **A game.** `newGame`, `rollOpening`, `rollDice`, `playMove` (one checker, one die, so a
  page can take them one at a time), `undoMove`, `endTurn`; the cube with `canDouble`,
  `offerDouble`, `takeDouble`, `dropDouble`, `beaverDouble`; `concede` and `agreeDraw`.
  `legalMoves(game)` is what may be played next in a turn that is half played.
  <br>**ゲーム**。`newGame`、`rollOpening`、`rollDice`、`playMove`（駒1つと目1つ。ページで1手ずつ受けられます）、`undoMove`、`endTurn`。キューブは `canDouble`、`offerDouble`、`takeDouble`、`dropDouble`、`beaverDouble`。ほかに `concede` と `agreeDraw` があります。手番の途中で次に指せる手は `legalMoves(game)` です。
- **A match.** `newMatch`, `startGame`, `finishGame`: the score, the Crawford game, the end.
  <br>**試合**。`newMatch`、`startGame`、`finishGame` で、得点、クロフォードのゲーム、終了を扱います。

### Match play and the cube / 試合とキューブ

- **Scoring:** a win is 1, a gammon (the other side has borne off nothing) 2 and a
  backgammon (and it still has a checker on the bar or in the winner's home board) 3, times
  the cube, when the rules count gammons.
  <br>**得点**：規則でギャモンを数える場合、通常の勝ちは1、ギャモン（相手が1個も上がっていない）は2、バックギャモン（さらに相手の駒がバーか勝者のホームに残る）は3で、それにキューブの値を掛けます。
- **The cube** is doubled by a side at the start of its turn, before it rolls, when it is in
  the middle or that side holds it; taken, it goes to the side that took it at twice the
  value; dropped, the side that doubled wins the value it showed before. It stops at 64 and
  is not in play in a one-point game.
  <br>**キューブ**は、中央にあるか自分が持っているとき、手番の初めの振る前にかけられます。相手が受けると値は2倍になって相手のものになり、降りるとかけた側が直前の値の点を得ます。64が上限で、1ポイントの試合では使いません。
- **Crawford:** the game after a side first comes within a point of winning the match is
  played without the cube, and there is one per match (`crawford: false` turns it off).
  <br>**クロフォード**：どちらかが初めて勝利まで1ポイントになった次のゲームはキューブなしで行います。試合に1回だけです（`crawford: false` で無効にできます）。
- **Dead cube:** when the cube shows enough for either side to win the match, nobody may
  turn it (`cubeIsDead`).
  <br>**デッドキューブ**：キューブの値が、どちらが勝っても試合が決まる大きさなら、誰もかけられません（`cubeIsDead`）。
- **Jacoby** (money play, `points: 0`): gammons and backgammons score only if the cube was
  turned. **Beavers** (money play): a side that is doubled may redouble at once and keep the
  cube; the other side takes it or drops. Both are off by default.
  <br>**ジャコビー**（マネープレイ、`points: 0`）：キューブがかけられた場合だけ、ギャモンとバックギャモンを数えます。**ビーバー**（マネープレイ）：ダブルされた側はすぐにかけ返してキューブを持ち続けられ、相手は受けるか降ります。どちらも初めは無効です。
- **Money play** is `points: 0`: games go on one after another, each scored alone.
  <br>**マネープレイ**は `points: 0` です。ゲームを続けて行い、1ゲームごとに得点します。

```ts
import { finishGame, newMatch, settingsFor, startGame } from "@johnmorrisdotca/sugoroku";

let match = newMatch(settingsFor("backgammon", { points: 5, cube: true, gammons: true }));
const game = startGame(match);          // a game with the match's score, and the cube unless it is the Crawford game
// …play it, then:
// match = finishGame(match, game.result);   // match.score, match.crawfordNext, match.over, match.winner
```
