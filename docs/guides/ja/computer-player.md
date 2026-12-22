---
title: "コンピューター"
section: explanation
order: 12
description: "4段階の強さ、評価、キューブの判断を説明します。"
---

## コンピューター

4段階の強さがあり、どれも遅くありません。このパッケージ用に書いたもので、GPL のコードはありません。

| 強さ | 内容 |
| --- | --- |
| `random` | 合法な手を同じ確率で選びます。ダブルはせず、ダブルは必ず受けます。 |
| `greedy` | 評価が最も良くなる局面の手を選びます。先は読みません。 |
| `careful` | 上位4つの手について1手番先を読みます。相手の21通りの目（Tabula は56通り）ごとに、相手が最も好む返し手と、その後の局面を調べます。 |
| `strong` | 同じ読みを上位10の手で行います。 |

**評価**（`evaluate`）は、いくつかの経験則をもとにピップ数で表した点です。レース（上がっていない駒の分を少し加味）、ブロットと36通りのうちそれに当たる目の数、ホームと外側に作ったポイント、プライム、相手の陣のアンカー、バーの駒、積み重ねを見ます。重みは手で決めたもの（`EVALUATION_WEIGHTS`）で、ゲームごとに変えられます。負けを目指すゲームでは逆に評価します。

ノートパソコンでの測定（Node 24、固定シードのゲーム、色は交互）では、`greedy` は `random` に200戦200勝し、各240戦で `careful` は `greedy` に57%、`strong` は55%勝ちました。これほど目の影響が大きいゲームでの、1手番先読みの効果です。1手の時間は中央値で0.1ミリ秒です。`strong` では遅いほうから20分の1の手で37ミリ秒、最大でも71ミリ秒です。読みには予算（`budget`、60ミリ秒）があり、超えると残りの候補を調べません。ゾロ目のように手が数百ある局面でも、0.1秒を十分に下回ります。

**キューブ**の判断は単純で、方法を公開しています。レース（両者がすれ違った後）では [Keith count](https://bkgm.com/articles/CubeHandlingInRaces/) を使います。各側のピップ数に無駄の分を足し、手番の側にはさらに7分の1を加えます。その値が相手と4以内ならダブル、3以内ならかけ返し、かける側の値が受ける側より2以上大きければ受けます。接触が残る局面（`careful` と `strong` のみ。`greedy` は受けるだけでダブルしません）では評価を勝率（`winChance`）にして、70% でダブル、25% で受けます。ビーバーはせず、Tabula と負けを目指すゲームではダブルしません。

```ts no-check
import { choosePlay, computerAction, stepComputer, wantsToDouble } from "@johnmorrisdotca/sugoroku";

choosePlay(game, { strength: "careful" });       // { moves, position }: the rest of the turn, chosen
computerAction(game, { strength: "strong" });    // what it would do next: throw, roll, double, play, end, take, drop
stepComputer(game, dice);                        // does it, with dice from a source, and says what it did
```
