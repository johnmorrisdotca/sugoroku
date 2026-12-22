---
title: "API の概要"
section: how-to
order: 12
description: "すべてのエクスポートとその内容です。"
---

## エクスポート

| エクスポート | 内容 |
| --- | --- |
| `otherSide(side)`, `sideIndex(side)`, `SIDES` | 2つの側 `white` と `black`、各側の数を保つ位置 |
| `VARIANTS`, `VARIANT_KEYS`, `variantSpec(key)`, `isVariantKey(value)` | 設定の行としての種類、そのキー、キーに対応する行 |
| `startCounts(spec)`, `startReserve(spec)` | 種類ごとの駒の開始位置と、盤の外から始まる数 |
| `settingsFor(variant, rules)`, `resolveRules(rules, spec)`, `rulesProblems(rules, spec)`, `DEFAULT_RULES`, `CUBE_LIMIT` | 種類と規則を、省略分を補って確かめたもの |
| `PRESETS`, `presetByName(name)`, `presetByKey(key)` | ItsYourTurn と GoldToken が掲げた名前。それぞれ種類と規則の組 |
| `cubeInPlay(rules, crawfordGame)` | 試合の中のそのゲームでキューブを使うか |
| `startPosition(spec)`, `positionKey(position)`, `withCounts(position, changes)` | 種類の開始局面、局面の文字列、駒の数を変えた複製 |
| `pipCount`, `countAt`, `opponentAt`, `onBoard`, `inPlay`, `checkersOf`, `allHome`, `inContact` | 局面を数える：ピップ、駒、全部がホームにあるか、まだヒットできるか |
| `mirrorPoint(spec, own)`, `boardPoint(spec, side, own)` | ある側のポイントが、相手の番号と盤ではどこに当たるか |
| `movesOfDie(spec, position, side, die)`, `applyMove(spec, position, side, move)` | 目1つで指せる手と、指した後の局面 |
| `legalPlays(spec, position, side, roll)`, `diceMustPlay`, `diceToPlay`, `canPlayAll`, `nextMoves`, `playMoves` | 手番全体：目で指せるすべての手、使う必要がある目、次に指せる手 |
| `newGame(settings, options)`, `rollOpening(game, throws)`, `rollDice(game, dice)` | ゲーム、最初の振り、サイコロを振ること |
| `legalMoves(game)`, `legalPlaysOf(game)`, `playMove(game, step)`, `undoMove`, `restartTurn`, `playTurn(game, moves)`, `endTurn`, `turnIsPlayed` | 手番を1手ずつ、またはまとめて指す |
| `canDouble`, `offerDouble`, `takeDouble`, `dropDouble`, `canBeaver`, `beaverDouble`, `cubeIsDead` | ダブリングキューブ |
| `concede(game, side, kind)`, `concedeKind`, `agreeDraw`, `winKind`, `multiplierOf` | 投了、引き分け、勝ちの点 |
| `newMatch(settings)`, `startGame(match)`, `finishGame(match, result)`, `pointsToGo(match, side)` | 試合：得点、クロフォードのゲーム、終了 |
| `seededDice(seed)`, `randomDice()`, `rollFrom(source, count)`, `openingFrom(source)`, `seededRandom(seed)`, `hashSeed(seed)` | サイコロと乱数。同じシードはどこでも同じ目になります |
| `formatMove`, `formatPlay`, `parseHops`, `parsePlay` | 標準の表記と手の相互変換 |
| `formatPosition`, `parsePosition` | すべての種類の局面の文字表現 |
| `positionId(position, onRoll)`, `positionFromId(id, onRoll, checkers)` | 標準の盤の14文字の局面 ID |
| `formatRecordHeader`, `formatOpening`, `formatTurn`, `formatResult`, `GameRecorder`, `replayRecord(text)` | 文字の記録と、規則とシードによる確認 |
| `choosePlay(game, options)`, `computerAction(game, options)`, `stepComputer(game, dice, options)`, `sideToAct(game)` | コンピューターの手と、次の行動 |
| `wantsToDouble(game, options)`, `wantsToTake(game, options)`, `chanceOfWinning(game, side)` | コンピューターのキューブの判断 |
| `evaluate`, `evaluateFor`, `winChance`, `keithCount`, `EVALUATION_WEIGHTS` | その判断に使う評価 |
| `drawSugoroku(position, options)`, `colourStyle`, `colourProperty`, `boardSize` | SVG テキストの盤面 |
| `mountSugoroku(host, options)`, `ensureSugorokuPlayStyle`, `sugorokuSay`, `sugorokuLanguageOf`, `createSounds`, `packagedSounds` | 遊べる盤面、そのスタイル、言葉、音 |

定数：`SUGOROKU_STYLE`、`SUGOROKU_PLAY_STYLE`、`SUGOROKU_STRINGS`、`SUGOROKU_BOARDS`、`SUGOROKU_BOARD_NAMES`、`SUGOROKU_CHECKER_SETS`、`SUGOROKU_CHECKER_SET_NAMES`、`SUGOROKU_COLOUR_NAMES`、`MOST_DRAWN`、`STRENGTHS`、`RECORD_VERSION`、`BAR`、`POINTS`、`SIDES`。関数はすべて純粋で、新しい値を返し、渡された値は変えません（状態を持つのはレコーダーと置いた盤面だけです）。すべてに型があり、依存パッケージはありません。生成される [API リファレンス](https://johnmorrisdotca.github.io/sugoroku/api.html)には、全エントリーの全エクスポートがシグネチャ付きで載ります。
