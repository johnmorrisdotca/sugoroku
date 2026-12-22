---
title: "The computer / コンピューター"
section: explanation
order: 12
description: "The four strengths, the evaluation and the cube. / 4段階の強さ、評価、キューブの判断を説明します。"
---

## The computer / コンピューター

Four strengths, none of them slow, written for this package; none of it is GPL.

4段階の強さがあり、どれも遅くありません。このパッケージ用に書いたもので、GPL のコードはありません。

| Strength / 強さ | What it does / 内容 |
| --- | --- |
| `random` | Any legal play with equal chance. Never doubles; takes every double.<br>合法な手を同じ確率で選びます。ダブルはせず、ダブルは必ず受けます。 |
| `greedy` | The play that leaves the best position by the evaluation, looking no further.<br>評価が最も良くなる局面の手を選びます。先は読みません。 |
| `careful` | Looks one turn ahead at its best four plays: for each of the other side's 21 rolls (56 for Tabula), the reply that side would like best, and what that leaves.<br>上位4つの手について1手番先を読みます。相手の21通りの目（Tabula は56通り）ごとに、相手が最も好む返し手と、その後の局面を調べます。 |
| `strong` | The same over its best ten plays.<br>同じ読みを上位10の手で行います。 |

The **evaluation** (`evaluate`) is a score in pips from a handful of rules of thumb: the race
(with a little for checkers still to bear off), blots and how many of the 36 rolls hit them,
points made in the home board and the outfield, a prime, an anchor in the other side's
board, checkers on the bar, and stacks. Its weights are set by hand
(`EVALUATION_WEIGHTS`) and may be changed per game. A game played to lose is judged the
other way up.

**評価**（`evaluate`）は、いくつかの経験則をもとにピップ数で表した点です。レース（上がっていない駒の分を少し加味）、ブロットと36通りのうちそれに当たる目の数、ホームと外側に作ったポイント、プライム、相手の陣のアンカー、バーの駒、積み重ねを見ます。重みは手で決めたもの（`EVALUATION_WEIGHTS`）で、ゲームごとに変えられます。負けを目指すゲームでは逆に評価します。

Measured on a laptop (Node 24, games from fixed seeds, colours alternating): `greedy` beat
`random` in 200 of 200 games, and over 240 games each `careful` beat `greedy` 57% of the time
and `strong` 55%: what one turn of lookahead buys at a game with dice this loud. A move takes
a median of 0.1 ms, 37 ms for the slowest twentieth of `strong`'s, and no more than 71 ms: the
lookahead is held to a budget (`budget`, 60 ms) after which it stops looking at further
candidates, so a position of hundreds of plays, such as a double, stays well under a tenth of a second.

ノートパソコンでの測定（Node 24、固定シードのゲーム、色は交互）では、`greedy` は `random` に200戦200勝し、各240戦で `careful` は `greedy` に57%、`strong` は55%勝ちました。これほど目の影響が大きいゲームでの、1手番先読みの効果です。1手の時間は中央値で0.1ミリ秒です。`strong` では遅いほうから20分の1の手で37ミリ秒、最大でも71ミリ秒です。読みには予算（`budget`、60ミリ秒）があり、超えると残りの候補を調べません。ゾロ目のように手が数百ある局面でも、0.1秒を十分に下回ります。

**The cube** is simple and documented: in a race (the sides have passed one another) it uses
the [Keith count](https://bkgm.com/articles/CubeHandlingInRaces/): each side's pips with a
few for waste, a seventh more for the side on roll; double when that count is within 4 of the
other's, redouble within 3, take when the doubler's is 2 or more above the taker's. Where the
sides are still in contact (`careful` and `strong` only; `greedy` takes and never doubles
there) the evaluation becomes a chance of winning (`winChance`) and it doubles at 70% and
takes at 25%. It never beavers, and never doubles at Tabula or in a game played to lose.

**キューブ**の判断は単純で、方法を公開しています。レース（両者がすれ違った後）では [Keith count](https://bkgm.com/articles/CubeHandlingInRaces/) を使います。各側のピップ数に無駄の分を足し、手番の側にはさらに7分の1を加えます。その値が相手と4以内ならダブル、3以内ならかけ返し、かける側の値が受ける側より2以上大きければ受けます。接触が残る局面（`careful` と `strong` のみ。`greedy` は受けるだけでダブルしません）では評価を勝率（`winChance`）にして、70% でダブル、25% で受けます。ビーバーはせず、Tabula と負けを目指すゲームではダブルしません。

```ts no-check
import { choosePlay, computerAction, stepComputer, wantsToDouble } from "@johnmorrisdotca/sugoroku";

choosePlay(game, { strength: "careful" });       // { moves, position }: the rest of the turn, chosen
computerAction(game, { strength: "strong" });    // what it would do next: throw, roll, double, play, end, take, drop
stepComputer(game, dice);                        // does it, with dice from a source, and says what it did
```
