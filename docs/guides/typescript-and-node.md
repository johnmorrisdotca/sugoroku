---
title: TypeScript and Node
section: how-to
order: 24
description: Use the rules on a server, with types and no page.
---

The rules need no page. A server can play a turn and check what a player sends.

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
