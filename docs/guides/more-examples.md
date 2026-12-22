---
title: "More examples / その他の使用例"
section: how-to
order: 11
description: "The cube, records, notation, names, images and server dice. / キューブ、記録、表記、名前、画像、サーバーのサイコロの例です。"
---

## More examples / その他の使用例

### Does the computer want the cube? / コンピューターはキューブをかけたいか

`wantsToDouble` and `chanceOfWinning` are the computer's cube: where the sides are in contact, it doubles at 70 percent. At the start of a game it does not:

`wantsToDouble` と `chanceOfWinning` はコンピューターのキューブの判断です。両者の駒がまだ接触する局面では、70% でダブルします。ゲームの開始直後はかけません。

```ts
import { chanceOfWinning, newGame, openingFrom, rollOpening, seededDice, settingsFor, wantsToDouble } from "@johnmorrisdotca/sugoroku";

let game = newGame(settingsFor("backgammon", { points: 3, cube: true }));
game = rollOpening(game, openingFrom(seededDice(2026)));
console.log(wantsToDouble(game, { strength: "strong" }));              // → false
console.log(chanceOfWinning(game, "white").toFixed(2));                // → 0.56
```

### Refuse a record that was changed / 書き換えられた記録を拒む

A move the rules do not allow, or an opening throw that is not the seed's, is found at its line:

規則にない手や、シードと合わない最初の目は、その行で見つかります。

```ts
import { replayRecord } from "@johnmorrisdotca/sugoroku";

const record = `sugoroku 1
variant backgammon
points 3
cube on
crawford on
jacoby off
beaver off
gammons on
seed 2026
game 1
open 3 2
white 32: 13/10/8
`;
const illegal = replayRecord(record.replace("13/10/8", "24/20 13/11"));
console.log(illegal.ok, !illegal.ok && illegal.line, !illegal.ok && illegal.reason);
// → false 12 "24/20 13/11" is not a legal play of 32
const changed = replayRecord(record.replace("open 3 2", "open 6 1"));
console.log(changed.ok, !changed.ok && changed.reason);                // → false the opening throw is not the seed's
```

### Notation, and a position ID / 表記と局面 ID

Plays read and write as standard notation (`24/18 13/11`, `bar/22*`, `6/off`), and the standard board's position has the 14-character ID the GNU Backgammon manual gives it:

手は標準の表記（`24/18 13/11`、`bar/22*`、`6/off`）で読み書きします。標準の盤の局面には、GNU Backgammon のマニュアルが定める14文字の ID があります。

```ts
import { formatPlay, newGame, openingFrom, parsePlay, positionId, rollOpening, seededDice, settingsFor, VARIANTS } from "@johnmorrisdotca/sugoroku";

let game = newGame(settingsFor("backgammon"));
console.log(positionId(game.position, "white"));                                         // → 4HPwATDgc/ABMA
game = rollOpening(game, openingFrom(seededDice(2026)));
const play = parsePlay(VARIANTS.backgammon, game.position, game.turn!, [3, 2], "24/21 13/11");
console.log(play && formatPlay(play));                                          // → 24/21 13/11
console.log(parsePlay(VARIANTS.backgammon, game.position, game.turn!, [3, 2], "24/20 13/11"));   // → null: not a play of 3 and 2
```

### The names of the two old sites / 2つの古いサイトでの名前

The names that ItsYourTurn and GoldToken printed are `PRESETS`, each a variant with its rules:

ItsYourTurn と GoldToken が掲げていた名前は `PRESETS` にあり、それぞれ種類と規則の組です。

```ts
import { PRESETS, presetByName, settingsFor, VARIANT_KEYS, VARIANTS } from "@johnmorrisdotca/sugoroku";

console.log(VARIANT_KEYS.length, PRESETS.length);                       // → 7 22
const preset = presetByName("Pro Backgammon-9");
console.log(preset?.key, preset?.variant, preset?.rules.points);        // → backgammon-9 backgammon 9
console.log(VARIANTS.tabula.dice);                                      // → 3
console.log(settingsFor("hypergammon", { points: 3, cube: true, gammons: true }).rules.points);   // → 3
```

### The board as an image / 盤面を画像にする

`drawSugoroku` returns SVG text: a server that only checks a game never loads it, and a page can put it anywhere an image goes:

`drawSugoroku` は SVG のテキストを返します。ゲームを確かめるだけのサーバーは読み込まずに済み、ページでは画像を置ける場所ならどこにでも置けます。

```ts
import { drawSugoroku } from "@johnmorrisdotca/sugoroku/draw";
import { newGame, settingsFor } from "@johnmorrisdotca/sugoroku";

const game = newGame(settingsFor("backgammon"));
const svg = drawSugoroku(game.position, { variant: "backgammon", numbers: true, board: "wood", style: true });
console.log(svg.startsWith("<svg"), svg.includes("class=\"sugoroku\""));    // → true true
```

### Dice from your own server / 自分のサーバーでサイコロを振る

With `dice: "host"` the board asks the page for its dice instead of rolling, so a server can be the one that throws them:

`dice: "host"` を指定すると、盤面は自分で振らずにページへ目を求めるので、サーバーがサイコロを振れます。

```ts no-run
import { mountSugoroku } from "@johnmorrisdotca/sugoroku/play";

const element = document.getElementById("board")!;
const board = mountSugoroku(element, { variant: "backgammon", dice: "host" });
element.addEventListener("sugoroku-need-dice", async () => {
  const { dice } = await (await fetch("/roll")).json();
  board.roll(dice);                       // for example [3, 1]
});
```
