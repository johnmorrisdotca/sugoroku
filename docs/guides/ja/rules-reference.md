---
title: "種類とルール"
section: explanation
order: 10
description: "7種類のゲーム、手番の進め方、試合とキューブを説明します。"
---

## ゲームの種類

それぞれは設定の行です。駒の数と開始位置、サイコロの数、ゾロ目の扱い、各側が回る向き、勝ちの条件を持ちます。エンジンは種類の名前ではなく、この行を読みます。

| 種類 | ゲーム |
| --- | --- |
| `backgammon` | 標準のゲームです。各15個の駒とサイコロ2つで、先にすべて上がると勝ちです。 |
| `backgammon-race` | 15個の駒はすべて盤の外のバーから始まり、ゲームを進めながらサイコロで盤に入れます。ヒットもあります。 |
| `anti-backgammon` | 同じ盤で負けを目指します。先にすべての駒を上がった側の負けです。各500手番で引き分けです。 |
| `nackgammon` | 後ろの駒が各2個ではなく4個で、ゲームが長くなります。 |
| `long-gammon` | 15個の駒がすべて24ポイントから始まります。 |
| `hypergammon` | 各3個の駒が、24、23、22ポイントから始まります。 |
| `tabula` | 古代ローマのゲームです。サイコロは3つでゾロ目の特例はなく、両者が同じ向きに同じ道を進みます。 |

種類の上に、名前が加える規則（試合の長さ、キューブ、クロフォード規則、ギャモン）が乗ります。2つのサイトが掲げた名前は `PRESETS`（`presetByName("Pro Backgammon-9")`）で、それぞれ種類と規則の組です。各名前の読み方、参照したページ、はっきりしなかった点は [docs/VARIANTS.md](../../VARIANTS.md) にあります。

```ts
import { PRESETS, presetByName, settingsFor, VARIANTS } from "@johnmorrisdotca/sugoroku";

presetByName("Nackgammon (5 Point)");    // { key: "nackgammon-5", variant: "nackgammon", rules: { points: 5, cube: true, … } }
settingsFor("hypergammon", { points: 3, cube: true, gammons: true });   // a variant and its rules, checked
VARIANTS.tabula.dice;                    // 3
```

## ルール

局面はただのデータです。各側について、自分から見た各ポイント（1は上がりに最も近く、24は最も遠い位置で、盤の描き方には関係ありません）の駒の数、バーの上、まだ入れていない駒、上がった駒の数を持ちます。値は書き換えず、どの関数も新しい値を返します。

- **手番**。`legalPlays(spec, position, side, roll)` は規則で認められる手番の指し方をすべて返します。両方の目を使えるなら両方、片方だけなら大きい目を使い、ゾロ目は4回、まずバーからの復帰、ヒット、ブロット、ちょうどの目での上がり（それより後ろに駒がなければ大きい目でも可）を扱います。どの種類も数千の局面で単純な総当たり探索と照らし合わせています。
- **ゲーム**。`newGame`、`rollOpening`、`rollDice`、`playMove`（駒1つと目1つ。ページで1手ずつ受けられます）、`undoMove`、`endTurn`。キューブは `canDouble`、`offerDouble`、`takeDouble`、`dropDouble`、`beaverDouble`。ほかに `concede` と `agreeDraw` があります。手番の途中で次に指せる手は `legalMoves(game)` です。
- **試合**。`newMatch`、`startGame`、`finishGame` で、得点、クロフォードのゲーム、終了を扱います。

### 試合とキューブ

- **得点**：規則でギャモンを数える場合、通常の勝ちは1、ギャモン（相手が1個も上がっていない）は2、バックギャモン（さらに相手の駒がバーか勝者のホームに残る）は3で、それにキューブの値を掛けます。
- **キューブ**は、中央にあるか自分が持っているとき、手番の初めの振る前にかけられます。相手が受けると値は2倍になって相手のものになり、降りるとかけた側が直前の値の点を得ます。64が上限で、1ポイントの試合では使いません。
- **クロフォード**：どちらかが初めて勝利まで1ポイントになった次のゲームはキューブなしで行います。試合に1回だけです（`crawford: false` で無効にできます）。
- **デッドキューブ**：キューブの値が、どちらが勝っても試合が決まる大きさなら、誰もかけられません（`cubeIsDead`）。
- **ジャコビー**（マネープレイ、`points: 0`）：キューブがかけられた場合だけ、ギャモンとバックギャモンを数えます。**ビーバー**（マネープレイ）：ダブルされた側はすぐにかけ返してキューブを持ち続けられ、相手は受けるか降ります。どちらも初めは無効です。
- **マネープレイ**は `points: 0` です。ゲームを続けて行い、1ゲームごとに得点します。

```ts
import { finishGame, newMatch, settingsFor, startGame } from "@johnmorrisdotca/sugoroku";

let match = newMatch(settingsFor("backgammon", { points: 5, cube: true, gammons: true }));
const game = startGame(match);          // a game with the match's score, and the cube unless it is the Crawford game
// …play it, then:
// match = finishGame(match, game.result);   // match.score, match.crawfordNext, match.over, match.winner
```
