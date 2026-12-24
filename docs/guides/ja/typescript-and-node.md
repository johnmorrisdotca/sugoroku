---
title: TypeScript と Node
section: how-to
order: 24
description: ページのないサーバーで、型つきでルールを使います。
---

ルールの部分はページがなくても使えます。サーバーで手番を進めて、プレイヤーから送られた手を確認できます。

## TypeScript

```ts no-check
import { formatPlay, legalPlaysOf, newGame, playTurn, rollOpening, settingsFor } from "@johnmorrisdotca/sugoroku";

const game = rollOpening(newGame(settingsFor("backgammon")), [3, 1]);
const play = legalPlaysOf(game)[0]!;
console.log(formatPlay(play.moves));
console.log(playTurn(game, play.moves).phase);

// @ts-expect-error a roll is numbers, not words
const wrong: number = "3-1";
console.log(typeof wrong);
```

## Node

```js no-check
// A server plays a turn by the rules. No DOM, no browser globals.
import { formatPlay, legalPlaysOf, newGame, playTurn, rollOpening, settingsFor } from "@johnmorrisdotca/sugoroku";

const game = rollOpening(newGame(settingsFor("backgammon")), [3, 1]);
const play = legalPlaysOf(game)[0];
console.log(formatPlay(play.moves));
console.log(playTurn(game, play.moves).phase);
```
