---
title: "API summary / API の概要"
section: how-to
order: 12
description: "Every export and what it does. / すべてのエクスポートとその内容です。"
---

## Exports / エクスポート

| Export / エクスポート | What it does / 内容 |
| --- | --- |
| `otherSide(side)`, `sideIndex(side)`, `SIDES` | the two sides, `white` and `black`, and where a side's counts are kept<br>2つの側 `white` と `black`、各側の数を保つ位置 |
| `VARIANTS`, `VARIANT_KEYS`, `variantSpec(key)`, `isVariantKey(value)` | the variants as rows of settings, their keys, and the row for a key<br>設定の行としての種類、そのキー、キーに対応する行 |
| `startCounts(spec)`, `startReserve(spec)` | where a variant's checkers start, and how many start off the board<br>種類ごとの駒の開始位置と、盤の外から始まる数 |
| `settingsFor(variant, rules)`, `resolveRules(rules, spec)`, `rulesProblems(rules, spec)`, `DEFAULT_RULES`, `CUBE_LIMIT` | a variant and its rules, filled in and checked<br>種類と規則を、省略分を補って確かめたもの |
| `PRESETS`, `presetByName(name)`, `presetByKey(key)` | the names ItsYourTurn and GoldToken printed, each as a variant with rules<br>ItsYourTurn と GoldToken が掲げた名前。それぞれ種類と規則の組 |
| `cubeInPlay(rules, crawfordGame)` | whether the cube is in play in a game of a match<br>試合の中のそのゲームでキューブを使うか |
| `startPosition(spec)`, `positionKey(position)`, `withCounts(position, changes)` | a variant's starting position, a position as a string, and a copy with counts changed<br>種類の開始局面、局面の文字列、駒の数を変えた複製 |
| `pipCount`, `countAt`, `opponentAt`, `onBoard`, `inPlay`, `checkersOf`, `allHome`, `inContact` | counting a position: pips, checkers, whether every checker is home, whether the sides can still hit<br>局面を数える：ピップ、駒、全部がホームにあるか、まだヒットできるか |
| `mirrorPoint(spec, own)`, `boardPoint(spec, side, own)` | which point of the other side's numbering, and of the board, a side's own point is<br>ある側のポイントが、相手の番号と盤ではどこに当たるか |
| `movesOfDie(spec, position, side, die)`, `applyMove(spec, position, side, move)` | every move of one die, and a position after a move<br>目1つで指せる手と、指した後の局面 |
| `legalPlays(spec, position, side, roll)`, `diceMustPlay`, `diceToPlay`, `canPlayAll`, `nextMoves`, `playMoves` | whole turns: every different play of a roll, which dice must be played, and what may be played next<br>手番全体：目で指せるすべての手、使う必要がある目、次に指せる手 |
| `newGame(settings, options)`, `rollOpening(game, throws)`, `rollDice(game, dice)` | a game, the opening throw, and a roll<br>ゲーム、最初の振り、サイコロを振ること |
| `legalMoves(game)`, `legalPlaysOf(game)`, `playMove(game, step)`, `undoMove`, `restartTurn`, `playTurn(game, moves)`, `endTurn`, `turnIsPlayed` | making a turn, a move at a time or whole<br>手番を1手ずつ、またはまとめて指す |
| `canDouble`, `offerDouble`, `takeDouble`, `dropDouble`, `canBeaver`, `beaverDouble`, `cubeIsDead` | the doubling cube<br>ダブリングキューブ |
| `concede(game, side, kind)`, `concedeKind`, `agreeDraw`, `winKind`, `multiplierOf` | giving up, drawing, and what a win is worth<br>投了、引き分け、勝ちの点 |
| `newMatch(settings)`, `startGame(match)`, `finishGame(match, result)`, `pointsToGo(match, side)` | a match: the score, the Crawford game, the end<br>試合：得点、クロフォードのゲーム、終了 |
| `seededDice(seed)`, `randomDice()`, `rollFrom(source, count)`, `openingFrom(source)`, `seededRandom(seed)`, `hashSeed(seed)` | dice and random numbers: the same seed gives the same dice everywhere<br>サイコロと乱数。同じシードはどこでも同じ目になります |
| `formatMove`, `formatPlay`, `parseHops`, `parsePlay` | moves as text in standard notation, and back<br>標準の表記と手の相互変換 |
| `formatPosition`, `parsePosition` | a position as text, for any variant<br>すべての種類の局面の文字表現 |
| `positionId(position, onRoll)`, `positionFromId(id, onRoll, checkers)` | the 14-character position ID of the standard board<br>標準の盤の14文字の局面 ID |
| `formatRecordHeader`, `formatOpening`, `formatTurn`, `formatResult`, `GameRecorder`, `replayRecord(text)` | games as text, and checking them against the rules and the seed<br>文字の記録と、規則とシードによる確認 |
| `choosePlay(game, options)`, `computerAction(game, options)`, `stepComputer(game, dice, options)`, `sideToAct(game)` | the computer's play and what it does next<br>コンピューターの手と、次の行動 |
| `wantsToDouble(game, options)`, `wantsToTake(game, options)`, `chanceOfWinning(game, side)` | the computer's cube<br>コンピューターのキューブの判断 |
| `evaluate`, `evaluateFor`, `winChance`, `keithCount`, `EVALUATION_WEIGHTS` | the evaluation behind it<br>その判断に使う評価 |
| `drawSugoroku(position, options)`, `colourStyle`, `colourProperty`, `boardSize` | the board as SVG text (`@johnmorrisdotca/sugoroku/draw`)<br>SVG テキストの盤面 |
| `mountSugoroku(host, options)`, `ensureSugorokuPlayStyle`, `sugorokuSay`, `sugorokuLanguageOf`, `createSounds`, `packagedSounds` | a board to play, its style, its words and its sounds (`@johnmorrisdotca/sugoroku/play`)<br>遊べる盤面、そのスタイル、言葉、音 |

Constants: `SUGOROKU_STYLE`, `SUGOROKU_PLAY_STYLE`, `SUGOROKU_STRINGS`, `SUGOROKU_BOARDS`,
`SUGOROKU_BOARD_NAMES`, `SUGOROKU_CHECKER_SETS`, `SUGOROKU_CHECKER_SET_NAMES`,
`SUGOROKU_COLOUR_NAMES`, `MOST_DRAWN`, `STRENGTHS`, `RECORD_VERSION`, `BAR`, `POINTS`, `SIDES`.
Every function is pure: it returns new values and never changes what it was given (the
recorder and the mounted board are the two things that keep state). Everything is typed, and
there are no dependencies. The generated [API reference](https://johnmorrisdotca.github.io/sugoroku/api.html) lists every export of every entry point with its signature.

定数：`SUGOROKU_STYLE`、`SUGOROKU_PLAY_STYLE`、`SUGOROKU_STRINGS`、`SUGOROKU_BOARDS`、`SUGOROKU_BOARD_NAMES`、`SUGOROKU_CHECKER_SETS`、`SUGOROKU_CHECKER_SET_NAMES`、`SUGOROKU_COLOUR_NAMES`、`MOST_DRAWN`、`STRENGTHS`、`RECORD_VERSION`、`BAR`、`POINTS`、`SIDES`。関数はすべて純粋で、新しい値を返し、渡された値は変えません（状態を持つのはレコーダーと置いた盤面だけです）。すべてに型があり、依存パッケージはありません。生成される [API リファレンス](https://johnmorrisdotca.github.io/sugoroku/api.html)には、全エントリーの全エクスポートがシグネチャ付きで載ります。
