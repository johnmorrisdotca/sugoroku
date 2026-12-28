<p align="center"><a href="https://johnmorrisdotca.github.io/sugoroku/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/sugoroku/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/sugoroku/main/docs/images/thumbnail.png" alt="Sugoroku: a backgammon board drawn as SVG in the middle of a match, the doubling cube at 2 and two dice just rolled." width="1200"></picture></a></p>

<h1 align="center">Sugoroku <sub>双六</sub> — Backgammon and its variants</h1>

<p align="center"><strong>Backgammon and its variants for JavaScript and TypeScript.</strong><br>
The full rules, the doubling cube and match play with the Crawford rule, Nackgammon, Long Gammon, Hypergammon, Tabula, Anti-Backgammon and a race that starts from the bar, games written as text that a server can replay move by move, a seeded dice sequence, standard move notation, position IDs, a computer player in four strengths, and the board drawn as SVG and played by touch and mouse in any page with one call or one tag. No dependencies.</p>

<p align="center"><strong>JavaScript と TypeScript で使える、バックギャモンと仲間のゲーム。</strong><br>
完全な規則、ダブリングキューブとクロフォード規則のある試合、Nackgammon、Long Gammon、Hypergammon、Tabula、Anti-Backgammon とバーから始めるレース、サーバーで1手ずつ再生できる文字の記録、シードで決まるサイコロ、標準の手の表記、局面 ID、4段階の強さのコンピューター、そして SVG で描く盤です。呼び出し1つかタグ1つで、どのページでもタッチやマウスで遊べます。依存パッケージはありません。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/sugoroku/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/sugoroku/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/sugoroku"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/sugoroku?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/sugoroku/docs/api/main/index.html"><img alt="11.6 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-11.6%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/sugoroku#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/sugoroku/"><strong>Play a game →</strong></a> · <a href="https://johnmorrisdotca.github.io/sugoroku/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/sugoroku/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/sugoroku/api.html">API reference</a> · <a href="docs/VARIANTS.md">The variants and their sources</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/sugoroku/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/sugoroku/main/docs/images/hero-desk-light.webp" alt="The demo on a desk, in English: the page's header with its language chooser, Docs link and cloth swatches, the game chooser (Backgammon, Race, Anti, Nackgammon, Long Gammon, Hypergammon, Tabula), the player choices, and a backgammon board in the middle of a match to 3 with the doubling cube at 2, black and white checkers on a green board with red and cream points, and the Roll dice, Double and Undo buttons under it." width="720">
</picture>
<br><em>A match to 3 against the computer, the cube at 2, on a desk.</em><br><em>パソコンで、コンピューターと3ポイントマッチ。キューブは2です。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/sugoroku/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/sugoroku/main/docs/images/hero-phone-light.webp" alt="The demo on a phone, in Japanese, in the device's light or dark: the board standing up on its end, with the same match in progress and the three buttons under it." width="220">
</picture>
<br><em>The same board standing up on a phone, in Japanese.</em><br><em>同じ盤をスマートフォンで縦向きに。表示は日本語です。</em>
</td>
</tr>
</table>

Sugoroku is the rules engine for backgammon and the games played on its board: the
classic game, and the relatives that ItsYourTurn.com and GoldToken.com played under their own
names (Pro Backgammon, Backgammon to 3, 5, 7 or 9 points, Nackgammon, Long Gammon,
Hypergammon, Tabula, Backgammon Race, Anti-Backgammon), each as a setting of one game. It is
played in [the demo](https://johnmorrisdotca.github.io/sugoroku/), with nothing to install.

Sugoroku は、バックギャモンとその盤で遊ぶゲームのルールエンジンです。標準のゲームと、ItsYourTurn.com や GoldToken.com が独自の名前で提供していた仲間のゲーム（Pro Backgammon、3・5・7・9ポイントの Backgammon、Nackgammon、Long Gammon、Hypergammon、Tabula、Backgammon Race、Anti-Backgammon）を、1つのゲームの設定としてまとめています。[デモ](https://johnmorrisdotca.github.io/sugoroku/)なら何もインストールせずに遊べます。

## In 30 seconds / 30秒で始める

```sh
npm install @johnmorrisdotca/sugoroku
```

```ts
import { choosePlay, formatPlay, legalPlaysOf, newGame, openingFrom, playTurn, rollDice, rollFrom, rollOpening, seededDice, settingsFor } from "@johnmorrisdotca/sugoroku";

const dice = seededDice(2026);                         // the same dice in every browser and every Node
let game = newGame(settingsFor("backgammon"));        // or "nackgammon", "long-gammon", "tabula" ...
while (game.phase === "opening") game = rollOpening(game, openingFrom(dice));   // a die each: the higher starts

game.turn;                                             // "white", with the opening roll to play: [3, 2]
legalPlaysOf(game).map((play) => formatPlay(play.moves));   // every different play: "24/21 24/22", "24/21 13/11", …
game = playTurn(game, choosePlay(game).moves);         // the computer plays one, in a few milliseconds
game = rollDice(game, rollFrom(dice));                 // the next side rolls
```

And in a page, a game to play against the computer, by touch and mouse, with nothing else to set up:

ページに置くだけで、タッチやマウスでコンピューターと対戦できます。ほかの準備は要りません。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/sugoroku@1/dist/element-define.js"></script>
<sugoroku-board variant="nackgammon" points="5" cube gammons black="strong"></sugoroku-board>
```

## Who it is for / こんな方に

- **Game sites and apps** that want backgammon with the rules already right: every move
  checked, the cube, gammons and the Crawford rule scored, and games a server can replay
  from text to be sure what was played, with the dice held to a seed.
  <br>**ゲームのサイトやアプリ**で、規則が正しく組み込まれたバックギャモンがほしい方。すべての手を確かめ、キューブ、ギャモン、クロフォード規則も得点に反映します。サーバーは文字の記録からゲームを再生して、何が指されたかを確かめられます。サイコロはシードで固定できます。
- **Anyone making a board game on the backgammon board**, who wants a variant to be a row
  of settings rather than a new engine, and a computer opponent and a drawing that
  already work for it.
  <br>**バックギャモンの盤を使うボードゲームを作る方**。新しいエンジンを作らず、設定の1行として種類を追加し、そのまま使えるコンピューター対戦と描画がほしい方に向いています。

## Features / 特長

- **Seven variants as rows of settings**, not seven engines: the classic, Backgammon Race, Anti-Backgammon, Nackgammon, Long Gammon, Hypergammon and Tabula, and the named ways of playing the two old sites printed (`PRESETS`).
  <br>**7種類のゲームは、7つのエンジンではなく設定の行です**。標準のゲーム、Backgammon Race、Anti-Backgammon、Nackgammon、Long Gammon、Hypergammon、Tabula と、2つの古いサイトが掲げていた名前付きの遊び方（`PRESETS`）があります。
- **Every rule checked**: the dice that must be played, entry from the bar, hitting, bearing off, the doubling cube, gammons and backgammons, the Crawford rule, Jacoby and beavers in money play. Held to a brute-force search on thousands of positions of every variant.
  <br>**すべての規則を確かめます**。使わなければならない目、バーからの復帰、ヒット、上がり、ダブリングキューブ、ギャモンとバックギャモン、クロフォード規則、マネープレイのジャコビーとビーバーです。どの種類も数千の局面で総当たりの探索と照らし合わせています。
- **Games as text a server can replay**, move by move against the rules, with the dice held to a seed, so a server can tell dice the game was given from dice somebody made up.
  <br>**サーバーで再生できる文字の記録**。規則に沿って1手ずつ再生し、サイコロはシードで固定されます。ゲームに与えられた目と、誰かが作った目をサーバーで見分けられます。
- **Standard notation** (`24/18 13/11`, `bar/22*`, `6/off`) read and written, and position IDs in the GNU Backgammon form for the standard board.
  <br>**標準の表記**（`24/18 13/11`、`bar/22*`、`6/off`）の読み書きと、標準の盤で使う GNU Backgammon 形式の局面 ID に対応します。
- **A computer player in four strengths**, written for this package, none of it GPL, with a cube it takes and offers sensibly.
  <br>**4段階の強さのコンピューター**。このパッケージ用に書いたもので、GPL のコードは含みません。キューブも適切に受けたり、かけたりします。
- **Drawn as SVG text**, in an entry of its own: five boards, four sets of checkers, and either way up for a phone.
  <br>**SVG のテキストとして描画します**。専用のエントリーに、5種類の盤と4組の駒があり、スマートフォン向けの縦向きにもできます。
- **Played in any page** by touch and mouse (tap a checker then a point, or drag), as one function call (`mountSugoroku`) or one tag (`<sugoroku-board>`), with a match, a cube, undo and a record kept for you.
  <br>**どのページでも遊べます**。タッチやマウス（駒を押して行き先を押すか、ドラッグ）で操作し、関数1つ（`mountSugoroku`）かタグ1つ（`<sugoroku-board>`）で置けます。試合、キューブ、手の取り消し、記録も管理します。
- **Optional sounds**: short CC0 clips for a checker set down, a hit, the dice and the cube.
  <br>**効果音（任意）**。駒を置く、ヒットする、サイコロとキューブを扱う短い CC0 の音です。
- **English, Japanese and French** in the board's words; English and Japanese in the demo.
  <br>盤面の言葉は**英語、日本語、フランス語**、デモは英語と日本語です。
- **No dependencies**, no network requests, and nothing stored outside the page it is in.
  <br>**依存パッケージはありません**。ネットワークへの通信はなく、置かれたページの外には何も保存しません。

### What's in it / 内容

Each picture is a board drawn by `drawSugoroku`, taken from [the demo](https://johnmorrisdotca.github.io/sugoroku/) with `pnpm screenshots:readme`, in light and dark: the opening position of six of the seven variants (Anti-Backgammon starts as the classic does). The hero is a seeded match played up by the package's own computer.

各画像は `drawSugoroku` が描いた盤面で、`pnpm screenshots:readme` により[デモ](https://johnmorrisdotca.github.io/sugoroku/)から明るい配色と暗い配色で撮っています。7種類のうち6種類の開始局面です（Anti-Backgammon の開始局面は標準と同じです）。上の大きな画像は、パッケージのコンピューターがシードを使って途中まで進めた試合です。

<table>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/sugoroku/main/docs/images/backgammon-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/sugoroku/main/docs/images/backgammon-desk-light.webp" alt="The classic backgammon board at the start: fifteen black and fifteen white checkers on the points of a green board, the bar down the middle, a cube on the left rail and a tray each side." width="400">
</picture>
<br><em><strong>Backgammon</strong>: fifteen each, two dice, bear off first.</em><br><em><strong>Backgammon</strong>：各15個、サイコロ2つ。先に上がれば勝ちです。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/sugoroku/main/docs/images/nackgammon-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/sugoroku/main/docs/images/nackgammon-desk-light.webp" alt="A Nackgammon board at the start: the classic position with four back checkers on each side's 24-point instead of two." width="400">
</picture>
<br><em><strong>Nackgammon</strong>: four back checkers each, for a longer game.</em><br><em><strong>Nackgammon</strong>：後ろの駒が各4個で、長いゲームになります。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/sugoroku/main/docs/images/long-gammon-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/sugoroku/main/docs/images/long-gammon-desk-light.webp" alt="A Long Gammon board at the start: all fifteen checkers of each side stacked on one point, the 24-point." width="400">
</picture>
<br><em><strong>Long Gammon</strong>: all fifteen start on the 24-point.</em><br><em><strong>Long Gammon</strong>：15個すべてが24ポイントから始まります。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/sugoroku/main/docs/images/hypergammon-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/sugoroku/main/docs/images/hypergammon-desk-light.webp" alt="A Hypergammon board at the start: three checkers each, on the 24, 23 and 22 points." width="400">
</picture>
<br><em><strong>Hypergammon</strong>: three checkers each.</em><br><em><strong>Hypergammon</strong>：駒は各3個です。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/sugoroku/main/docs/images/tabula-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/sugoroku/main/docs/images/tabula-desk-light.webp" alt="A Tabula board at the start: fifteen checkers on each side waiting on the bar, and the track empty, in a dark-themed board." width="400">
</picture>
<br><em><strong>Tabula</strong>: the Roman game, three dice, both sides one way round.</em><br><em><strong>Tabula</strong>：古代ローマのゲーム。サイコロ3つで、両者は同じ向きに進みます。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/sugoroku/main/docs/images/backgammon-race-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/sugoroku/main/docs/images/backgammon-race-desk-light.webp" alt="A Backgammon Race board at the start: all fifteen checkers of both sides on the bar, none yet on the points." width="400">
</picture>
<br><em><strong>Backgammon Race</strong>: every checker enters from the bar.</em><br><em><strong>Backgammon Race</strong>：すべての駒がバーから入ります。</em>
</td>
</tr>
</table>

## Use it in your project / プロジェクトで使う

### Install under another name / 別の名前でインストールする

```sh
npm install backgammon@npm:@johnmorrisdotca/sugoroku
```

```ts no-check
import { settingsFor } from "backgammon";
console.log(settingsFor("backgammon").variant);
```

### Install / インストール

```sh
npm install @johnmorrisdotca/sugoroku
```

```sh
pnpm add @johnmorrisdotca/sugoroku
```

```sh
yarn add @johnmorrisdotca/sugoroku
```

A page with no bundler loads the board as a tag from a CDN, naming the major version so that a release that changes what you use is one you choose:

バンドラーを使わないページでは、CDN からタグとして盤面を読み込みます。メジャーバージョンを指定するので、使っている部分が変わるリリースは自分で選んで取り込めます。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/sugoroku@1/dist/element-define.js"></script>
```

Sugoroku is three things, each usable without the others: **the rules** (a position, a game, a match, text records, dice and the computer, as plain functions), **the drawing** (SVG text), and **the page** (a mounted board or a tag). The table at the end of [API](#api) says which entry holds which.

Sugoroku は3つの部分からなり、それぞれ単独で使えます。**規則**（局面、ゲーム、試合、文字の記録、サイコロ、コンピューターを扱う関数）、**描画**（SVG のテキスト）、**ページ**（置いた盤面またはタグ）です。どのエントリーに何があるかは [API](#api) の表をご覧ください。

### 1. The API alone, on a server / 1. サーバーで API だけを使う

A server that wants to be sure what was played takes the record the board keeps and replays it:

何が指されたかを確かめたいサーバーは、盤面が残した記録を受け取って再生します。

```ts no-check
import { replayRecord } from "@johnmorrisdotca/sugoroku";

const replayed = replayRecord(textFromTheBrowser);
if (!replayed.ok) throw new Error(`line ${replayed.line}: ${replayed.reason}`);
replayed.match.over;      // every game's result and the match's score, worked out from the moves
replayed.match.winner;
```

Importing the main entry on a server is safe: it touches no page.

メインのエントリーはページに触れないので、サーバーで読み込んでも安全です。

### 2. One tag, no bundler / 2. タグ1つ、バンドラーなし

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/sugoroku@1/dist/element-define.js"></script>
<sugoroku-board variant="nackgammon" points="5" cube="on" gammons="on" black="strong"></sugoroku-board>
<script>
  document.querySelector("sugoroku-board").addEventListener("sugoroku-end", (event) => console.log(event.detail.record));
</script>
```

### 3. A bundler, and a framework / 3. バンドラーとフレームワーク

`import "@johnmorrisdotca/sugoroku/element/define"` once, in code that runs in the browser, and `<sugoroku-board>` is a tag like any other. The tag draws itself in the page's own DOM, so the page's CSS reaches it. Its attributes are read again when they change (a change to the variant or the rules starts a new match), and it speaks through DOM events (`sugoroku-roll`, `sugoroku-move`, `sugoroku-turn`, `sugoroku-cube`, `sugoroku-end`) that carry a `detail`.

ブラウザーで動くコードで `import "@johnmorrisdotca/sugoroku/element/define"` を一度実行すると、`<sugoroku-board>` をほかのタグと同じように使えます。タグはページ自身の DOM に描くので、ページの CSS が届きます。属性が変わると読み直し（種類や規則を変えると新しい試合になります）、`detail` を持つ DOM イベント（`sugoroku-roll`、`sugoroku-move`、`sugoroku-turn`、`sugoroku-cube`、`sugoroku-end`）で知らせます。

```jsx
// React 19
import { useEffect, useRef } from "react";
import "@johnmorrisdotca/sugoroku/element/define";

export function Table({ onEnd }) {
  const board = useRef(null);
  useEffect(() => {
    const listen = (event) => onEnd(event.detail.record);
    board.current?.addEventListener("sugoroku-end", listen);
    return () => board.current?.removeEventListener("sugoroku-end", listen);
  }, [onEnd]);
  return <sugoroku-board ref={board} variant="backgammon" points="5" cube="on" gammons="on" black="strong" />;
}
```

```vue
<!-- Vue 3: tell the compiler the tag is not a Vue component -->
<script setup>
import "@johnmorrisdotca/sugoroku/element/define";
</script>
<template>
  <sugoroku-board variant="backgammon" points="5" cube="on" gammons="on" black="strong" @sugoroku-end="(event) => console.log(event.detail.record)" />
</template>
<!-- in vite.config: vue({ template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith("sugoroku-") } } }) -->
```

```svelte
<!-- Svelte 5 -->
<script>
  import "@johnmorrisdotca/sugoroku/element/define";
  let board;
  $effect(() => {
    const listen = (event) => console.log(event.detail.record);
    board.addEventListener("sugoroku-end", listen);
    return () => board.removeEventListener("sugoroku-end", listen);
  });
</script>
<sugoroku-board bind:this={board} variant="backgammon" points="5" cube="on" gammons="on" black="strong"></sugoroku-board>
```

```ts no-check
// Angular: a standalone component with CUSTOM_ELEMENTS_SCHEMA
import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "@johnmorrisdotca/sugoroku/element/define";

@Component({
  selector: "app-table",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<sugoroku-board variant="backgammon" points="5" cube="on" gammons="on" black="strong" (sugoroku-end)="ended($event)"></sugoroku-board>`,
})
export class Table {
  ended(event: Event) { console.log((event as CustomEvent).detail.record); }
}
```

In Next.js or any server-rendering framework, import the define entry from a client component, so the tag is defined in the browser. Or skip the tag and call `mountSugoroku(element, options)` from `@johnmorrisdotca/sugoroku/play` in an effect: the handle it returns has `destroy()`.

Next.js などサーバーで描画するフレームワークでは、クライアントコンポーネントから define のエントリーを読み込み、タグがブラウザーで定義されるようにします。タグを使わず、effect の中で `@johnmorrisdotca/sugoroku/play` の `mountSugoroku(element, options)` を呼ぶ方法もあります。返されるハンドルには `destroy()` があります。

These recipes are written to the tag's documented attributes and events; they are not built from the packed tarball by this repository's tests, which play the tag in a bare page in Chromium and WebKit.

これらの例は、文書に書かれたタグの属性とイベントに合わせて書いています。このリポジトリのテストは、パックした配布物からこれらを組み立てるのではなく、素のページに置いたタグを Chromium と WebKit で操作します。

## Examples / 使用例

Every TypeScript and JavaScript block that can run is type-checked against the built package and run by `pnpm test:readme`, so the output after `// →` is what the code prints. The rules need no page and no network, so most of these run under Node.

実行できる TypeScript と JavaScript のブロックは、`pnpm test:readme` でビルドしたパッケージに対して型を確かめてから実行します。`// →` の後は、コードが表示する内容です。規則はページもネットワークも要らないので、ほとんどは Node で動きます。

### A page with nothing else / ほかに何もないページ

Save this as a file and open it: one script and one tag. The board is the whole game, a match against the computer, played by touch or mouse:

ファイルに保存して開くだけです。スクリプト1つとタグ1つで、盤面がゲーム全体になります。タッチやマウスでコンピューターと試合ができます。

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Backgammon</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/sugoroku@1/dist/element-define.js"></script>
<sugoroku-board variant="nackgammon" points="5" cube gammons black="strong" seed="2026"></sugoroku-board>
```

### Every play of a roll / 出た目で指せる手をすべて調べる

`legalPlaysOf(game)` lists every different play of the dice in hand, so a board never has to know a rule; `formatPlay` writes one in standard notation. Here, after the opening throw of a 3 and a 2:

`legalPlaysOf(game)` は手元の目で指せる手をすべて挙げるので、盤面側が規則を知る必要はありません。`formatPlay` は手を標準の表記にします。次は、最初に3と2が出た場合です。

```ts
import { formatPlay, legalPlaysOf, newGame, openingFrom, rollOpening, seededDice, settingsFor } from "@johnmorrisdotca/sugoroku";

const dice = seededDice(2026);                         // the same dice in every browser and every Node
let game = newGame(settingsFor("backgammon"));
game = rollOpening(game, openingFrom(dice));           // a die each: the higher starts
console.log(game.turn, game.need);                     // → white [ 3, 2 ]
const plays = legalPlaysOf(game);
console.log(plays.length);                             // → 17
console.log(plays.slice(0, 3).map((play) => formatPlay(play.moves)));   // → [ '24/21 24/22', '24/21 13/11', '24/21 8/6' ]
```

### The computer, at four strengths / 4段階の強さのコンピューター

The four strengths are written for this package, and none of it is GPL. The same position, the same roll, and what each would play:

4段階の強さはこのパッケージ用に書いたもので、GPL のコードはありません。同じ局面、同じ目で、それぞれが指す手は次のとおりです。

```ts
import { choosePlay, formatPlay, newGame, openingFrom, rollOpening, seededDice, settingsFor, STRENGTHS } from "@johnmorrisdotca/sugoroku";

let game = newGame(settingsFor("backgammon"));
game = rollOpening(game, openingFrom(seededDice(2026)));
for (const strength of STRENGTHS) console.log(strength, formatPlay(choosePlay(game, { strength, random: () => 0.5 }).moves));
// → random 13/10 6/4
// → greedy 13/10/8
// → careful 13/10/8
// → strong 13/10/8
```

### Write a record, and replay it on a server / 記録を書き、サーバーで再生する

A server that wants to be sure what was played takes the record the board keeps and replays it against the rules. `GameRecorder` writes one as a game is played; `replayRecord` checks every move, every double and every score, and the dice against the seed:

何が指されたかを確かめたいサーバーは、盤面が残す記録を受け取り、規則に沿って再生します。`GameRecorder` は遊びながら記録を書きます。`replayRecord` はすべての手、ダブル、得点と、シードに対する目を確かめます。

```ts
import { choosePlay, GameRecorder, newGame, openingFrom, replayRecord, rollOpening, seededDice, settingsFor } from "@johnmorrisdotca/sugoroku";

const settings = settingsFor("backgammon", { points: 3, cube: true, gammons: true });
const throws = openingFrom(seededDice(2026));
const game = rollOpening(newGame(settings), throws);

const recorder = new GameRecorder(settings, 2026);
recorder.startGame();
recorder.opening(throws);
recorder.turn(game.turn!, game.need, choosePlay(game, { strength: "careful", random: () => 0.5 }).moves);
const record = recorder.text();
console.log(record.split("\n").slice(-4, -1).join(" | "));    // → game 1 | open 3 2 | white 32: 13/10/8
const replayed = replayRecord(record);
console.log(replayed.ok, replayed.ok && replayed.current?.phase);      // → true before-roll
```

### Mount a board, and listen / 盤面を置いてイベントを受け取る

`mountSugoroku` is the tag as a function call; it keeps the match, the cube, undo and a record for you, and says what happens as events:

`mountSugoroku` はタグと同じものを関数で呼び出します。試合、キューブ、手の取り消し、記録を管理し、起きたことをイベントで知らせます。

```ts no-run
import { mountSugoroku } from "@johnmorrisdotca/sugoroku/play";

const element = document.getElementById("board")!;
const board = mountSugoroku(element, {
  variant: "nackgammon",
  rules: { points: 5, cube: true, gammons: true },
  computer: { black: "strong" },          // either side, or both, or neither
  seed: 2026,                             // the dice from a seed; left out, random
  sound: true,
});
element.addEventListener("sugoroku-turn", (event) => console.log((event as CustomEvent).detail.notation));
element.addEventListener("sugoroku-end", () => fetch("/matches", { method: "POST", body: board.record() }));
```

### A look of your own / 独自の見た目

Every colour is a CSS variable on `.sugoroku`, set by the page (the table is in the [theming guide](docs/guides/theming.md)); a named board (`board: "wood"`) and a set of checkers (`checkers: "contrast"`) come with the package:

色はすべて `.sugoroku` の CSS 変数で、ページから指定できます（一覧は[見た目の設定のガイド](docs/guides/theming.md)）。名前付きの盤（`board: "wood"`）と駒の組（`checkers: "contrast"`）もパッケージに含まれます。

```css
sugoroku-board .sugoroku {
  --sg-felt: #1d4e5f;
  --sg-frame: #4a2f1b;
}
```

### Guides / ガイド

| Guide / ガイド | What it covers / 内容 |
| --- | --- |
| [Variants and rules / 種類とルール](docs/guides/rules-reference.md) | The seven variants, how a turn is made, match play and the cube.<br>7種類のゲーム、手番の進め方、試合とキューブを説明します。 |
| [Games as text / 文字で残すゲーム](docs/guides/text-format.md) | Records that a server replays, seeds and position IDs.<br>サーバーで再生する記録、シード、局面 ID を説明します。 |
| [The computer / コンピューター](docs/guides/computer-player.md) | The four strengths, the evaluation, measurements and the cube.<br>4段階の強さ、評価、測定結果、キューブの判断を説明します。 |
| [Drawing and playing / 描画とプレイ](docs/guides/board-reference.md) | Drawing options, the mounted board, events, sounds and the tag's attributes.<br>描画のオプション、置く盤面、イベント、効果音、タグの属性を説明します。 |
| [More examples / その他の使用例](docs/guides/more-examples.md) | The cube, a changed record, notation, the old sites' names, images and server dice.<br>キューブ、書き換えた記録、表記、古いサイトの名前、画像化、サーバーのサイコロの例です。 |
| [API summary / API の概要](docs/guides/api-summary.md) | Every export and what it does.<br>すべてのエクスポートとその内容です。 |
| [Plain HTML and CDNs / 素の HTML と CDN](docs/guides/html-and-cdn.md) | One script tag from jsDelivr or unpkg, and a board.<br>jsDelivr か unpkg のスクリプト1つで、盤を置きます。 |
| [In an iframe / iframe で埋め込む](docs/guides/embed-in-an-iframe.md) | A playable board in another site, with every setting of its address.<br>ほかのサイトに遊べる盤を置きます。URL の指定も説明します。 |
| [Vite and webpack / Vite と webpack](docs/guides/bundlers.md) | A board in a bundled project.<br>バンドラーを使うプロジェクトで盤を置きます。 |
| [React, Vue, Svelte and Angular / React・Vue・Svelte・Angular](docs/guides/frameworks.md) | A component for each, tested as shown.<br>それぞれのコンポーネントの書き方です。掲載どおりのコードをテストしています。 |
| [TypeScript and Node / TypeScript と Node](docs/guides/typescript-and-node.md) | Types, and the rules on a server.<br>型の使い方と、サーバーでのルール判定を説明します。 |
| [Accessibility / アクセシビリティ](docs/guides/accessibility.md) | What the mounted board and the tag do, and where they fall short.<br>置いた盤面とタグができることと、足りない点を説明します。 |
| [Theming / 見た目の設定](docs/guides/theming.md) | Every colour property with its light and dark values.<br>すべての色のプロパティと、明暗それぞれの値です。 |

## API

The [documentation](https://johnmorrisdotca.github.io/sugoroku/docs/) has paired guides, search and checked examples; the [API index](https://johnmorrisdotca.github.io/sugoroku/api.html) has the export anchors.

[ドキュメント](https://johnmorrisdotca.github.io/sugoroku/docs/)には2言語のガイド、検索、確認済みの例があります。[API の索引](https://johnmorrisdotca.github.io/sugoroku/api.html)には各エクスポートへのリンクがあります。

Every export is listed, with what it does, in the [API summary](docs/guides/api-summary.md).

すべてのエクスポートとその内容は [API の概要](docs/guides/api-summary.md) にあります。

| Import / インポート | What it holds / 内容 |
| --- | --- |
| `@johnmorrisdotca/sugoroku` | the rules, the cube, matches, text formats, dice and the computer<br>規則、キューブ、試合、文字の形式、サイコロ、コンピューター |
| `@johnmorrisdotca/sugoroku/draw` | the drawing, its style and its colours<br>描画、そのスタイルと色 |
| `@johnmorrisdotca/sugoroku/play` | the playable board, with its words and sounds<br>言葉と音を備えた遊べる盤面 |
| `@johnmorrisdotca/sugoroku/element` | the `SugorokuBoard` class of the tag<br>タグの `SugorokuBoard` クラス |
| `@johnmorrisdotca/sugoroku/element/define` | defines `<sugoroku-board>` on the page<br>ページに `<sugoroku-board>` を定義します |

## Theming / 見た目の設定

Every property, with what it colours and its light and dark values, is in the [theming guide](docs/guides/theming.md).

すべてのプロパティと、色を付ける場所、明るい配色と暗い配色の値は、[見た目の設定のガイド](docs/guides/theming.md) にあります。

```css
.sugoroku { --sg-point-b: #3b5b8e; --sg-selected: #ffffff; }
.sugoroku-play { --sgp-accent: #8a1c1c; }
```

Points, bar and trays carry `data-board`, `data-bar` and `data-tray` for a page to listen on; checkers carry `data-side`.

ポイント、バー、トレーにはページでイベントを受ける `data-board`、`data-bar`、`data-tray` があり、駒には `data-side` があります。

## Limits / 制限

All of these are held by tests; the named ones are exported.

次の内容はすべてテストで固定しています。名前を挙げた定数はエクスポートされます。

| Limit / 制限 | Value / 値 | Where / 参照 |
| --- | --- | --- |
| Variants<br>種類 | the keys of `VARIANT_KEYS`<br>`VARIANT_KEYS` のキー | the table under [The variants](docs/guides/rules-reference.md)<br>[ゲームの種類](docs/guides/rules-reference.md)の表 |
| A match<br>試合 | 0 (money play, game after game) or a whole number of points<br>0（マネープレイで続けて遊ぶ）か、整数のポイント | `rulesProblems` says what else is refused<br>ほかに受け付けない値は `rulesProblems` が示します |
| What the cube shows<br>キューブの値 | up to 64<br>64まで | `CUBE_LIMIT` |
| Checkers a side<br>各側の駒 | 15, except Hypergammon's 3<br>15個。Hypergammon は3個 | `variantSpec(key).checkers` |
| Dice to a turn<br>手番のサイコロ | 2, and 3 at Tabula<br>2つ。Tabula は3つ | `variantSpec(key).dice` |
| A game of Anti-Backgammon<br>Anti-Backgammon の1ゲーム | a draw after 500 turns each<br>各500手番で引き分け | `variantSpec("anti-backgammon").drawAfter` |
| Checkers drawn on a stack<br>積んで描く駒 | 5, then a count on the fifth<br>5個まで。5個目に数を表示 | `MOST_DRAWN` |
| The computer's strengths<br>コンピューターの強さ | `random`, `greedy`, `careful`, `strong` | `STRENGTHS` |
| The computer's look-ahead<br>コンピューターの先読み | its best 4 plays (`careful`) or 10 (`strong`), stopping after 60 ms<br>上位4手（`careful`）か10手（`strong`）で、60ミリ秒で打ち切り | the `budget` option of `choosePlay`<br>`choosePlay` の `budget` オプション |
| A position ID<br>局面 ID | 14 characters, for the standard board; null for Backgammon Race and Tabula<br>標準の盤で14文字。Backgammon Race と Tabula は null | `positionId` |
| A record<br>記録 | starts with `sugoroku 1`<br>`sugoroku 1` で始まります | `RECORD_VERSION` |

## Accessibility / アクセシビリティ

The mounted board is played by tap or drag, says in a line of text what is happening, and does not rely on colour alone. It has no keyboard play. The full list of what is done, and what is not, is in the [accessibility guide](docs/guides/accessibility.md).

置いた盤面はタップかドラッグで遊び、状況を文章の行で伝え、色だけに頼りません。キーボードでは操作できません。できていることとできていないことの一覧は、[アクセシビリティのガイド](docs/guides/accessibility.md) にあります。

## Browser support / 対応ブラウザー

Any browser with ES2020 modules, custom elements, Pointer Events, `ResizeObserver` and CSS `color-mix`: Chrome and Edge 111, Safari 16.2, Firefox 113. The element draws in the page's own DOM, with no shadow DOM. The demo is played in Chromium at a phone's width (with touch) and a desk's, and in WebKit at a phone's width; Firefox is not in that run. The rules, the formats and the computer need no DOM and run in Node 22 or later (CI tests 22 and 24); Deno and Bun are not tested. The sounds need `Audio` and are off unless asked for.

ES2020 モジュール、カスタム要素、Pointer Events、`ResizeObserver`、CSS の `color-mix` に対応するブラウザーで動きます。Chrome と Edge 111、Safari 16.2、Firefox 113 以降です。要素は shadow DOM を使わず、ページ自身の DOM に描きます。デモは Chromium のスマートフォン幅（タッチ）とパソコン幅、WebKit のスマートフォン幅で操作して確かめます。Firefox は含みません。規則、形式、コンピューターは DOM が要らず、Node 22 以降で動きます（CI は22と24で確認）。Deno と Bun は確認していません。効果音には `Audio` が必要で、指定しない限り鳴りません。

## Languages / 言語

English, Japanese and French, chosen by the `lang` of the board's element or the page's (any `fr-*` tag is French), and followed when it changes. The board's words (`SUGOROKU_STRINGS`) are in all three. **Japanese and French: included; not yet reviewed by a native reader. Corrections welcome.** Every string of the board is listed beside its English in [docs/strings-ja.md](./docs/strings-ja.md) and [docs/strings-fr.md](./docs/strings-fr.md), and there is an [issue template](https://github.com/johnmorrisdotca/sugoroku/issues/new?template=fix-a-translation.md) for fixing one. Any other language is a table of your own. The notation is the standard one (`24/18 13/11`) in each.

英語、日本語、フランス語があります。盤の要素かページの `lang` で選び（`fr-*` はすべてフランス語）、変わると表示も切り替わります。盤の言葉（`SUGOROKU_STRINGS`）は3言語すべてにあります。**日本語とフランス語は収録済みですが、母語話者の確認はまだです。直しの提案を歓迎します**。盤の文言はすべて、英語と並べて [docs/strings-ja.md](./docs/strings-ja.md) と [docs/strings-fr.md](./docs/strings-fr.md) にあります。直すための [issue テンプレート](https://github.com/johnmorrisdotca/sugoroku/issues/new?template=fix-a-translation.md)もあります。ほかの言語は自分で表を用意して使えます。手の表記はどの言語でも標準のもの（`24/18 13/11`）です。

## Roadmap / 今後の予定

Not here yet, each welcome as an [issue](https://github.com/johnmorrisdotca/sugoroku/issues):

次の機能はまだありません。どれも [issue](https://github.com/johnmorrisdotca/sugoroku/issues) で歓迎します。

- Keyboard play. The board is played by touch and mouse; there are no key handlers yet.
  <br>キーボード操作。今はタッチとマウスで遊びます。キー操作の処理はまだありません。
- A command line: play a game between two computers and print it as text, replay a record, read a position ID.
  <br>コマンドライン。コンピューター同士のゲームを文字で表示し、記録を再生し、局面 ID を読みます。

Left out: play over a network (a record is plain text, so your own server can carry it), and anything played for stakes.

対象外：ネットワーク対戦（記録はただの文章なので、自分のサーバーで運べます）と、何かを賭ける遊び。

## Architecture / 構成

The layers (board, move, turn, game, match, record, drawing) are in the [architecture guide](docs/guides/architecture.md).

層（盤、手、手番、ゲーム、試合、記録、描画）は[構成ガイド](docs/guides/architecture.md)で説明しています。

<a name="the-name"></a>

## The name / 名前について

*Sugoroku* (双六) is the Japanese name for backgammon, and the name of its Japanese cousin.
*Ban-sugoroku* (盤双六, "board sugoroku") is a tables game of the backgammon family that
came to Japan from China by the seventh century at the latest, and was played by the
nobility through the Nara and Heian periods. It was forbidden for gambling in 689 and
again in 754. 双六 is "double six", the highest throw of two dice. Today the word more
often means *e-sugoroku* (絵双六), the children's race game with a single die, which grew
out of the older game; backgammon came back in the Meiji era as "Western sugoroku" (西洋双六).

*Sugoroku*（双六）はバックギャモンを指す日本語の名前で、日本のよく似たゲームの名前でもあります。*盤双六*（ばんすごろく）はバックギャモンの仲間の盤上ゲームで、遅くとも7世紀までに中国から日本へ伝わり、奈良時代と平安時代を通じて貴族に遊ばれました。689年と754年には賭け事として禁じられています。双六は「六のぞろ目」、2つのサイコロで出る最も大きい目です。今では多くの場合、サイコロ1つで進む子どものゲーム*絵双六*を指します。これは古いゲームから生まれたもので、バックギャモンは明治時代に「西洋双六」として戻ってきました。

This package is for the older game. The sources are
[Sugoroku on Wikipedia](https://en.wikipedia.org/wiki/Sugoroku) and
[すごろく on the Japanese Wikipedia](https://ja.wikipedia.org/wiki/%E3%81%99%E3%81%94%E3%82%8D%E3%81%8F); checked 2026-10-01.

このパッケージは古いほうのゲームを扱います。参照元は[英語版 Wikipedia の Sugoroku](https://en.wikipedia.org/wiki/Sugoroku) と[日本語版 Wikipedia のすごろく](https://ja.wikipedia.org/wiki/%E3%81%99%E3%81%94%E3%82%8D%E3%81%8F)です（2026-10-01に確認）。

## Where it comes from, and where it is used / 作られた背景と使われている場所

Sugoroku was made for [Itsutsu](https://itsutsu.com), a site for board games, puzzles, card games and dice games played at your own pace. The variants are the ones ItsYourTurn.com and GoldToken.com offered; [docs/VARIANTS.md](./docs/VARIANTS.md) says how each name was read and from which pages. The computer player, the evaluation and the cube are written for this package.

Sugoroku は、ボードゲーム、パズル、カードゲーム、サイコロゲームを自分のペースで遊ぶサイト [Itsutsu](https://itsutsu.com) のために作りました。種類は ItsYourTurn.com と GoldToken.com が提供していたもので、各名前の読み方と参照ページは [docs/VARIANTS.md](./docs/VARIANTS.md) にあります。コンピューター、評価、キューブの判断はこのパッケージ用に書いたものです。

### Used by / 利用例

Nobody is listed yet. Using Sugoroku in something? Open an *Add my project* issue and we will add you.

掲載はまだありません。Sugoroku を使って何か作っていれば、*Add my project* の issue を開いてください。追加します。

### The family / ファミリー

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Sugoroku is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Sugoroku は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Sugoroku.** All the demos share one header and footer and link to each other.

**このパッケージは Sugoroku です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Development / 開発

```sh
pnpm install --frozen-lockfile
pnpm check          # Biome, TypeScript, build, package, Vitest coverage floor
pnpm lint           # Biome format and lint checks
pnpm test:coverage  # Vitest with the coverage floors
pnpm test:usage     # every way of using the package, built and opened
pnpm test:package   # pack, install and import it as somebody who installed it would
pnpm site           # build the demo into site/
pnpm docs:site      # build the demo and documentation as the Pages workflow publishes them
SUGOROKU_TEST_PORT=8826 pnpm test:demo  # Playwright, screenshots, axe
pnpm test:readme    # type-check and run the README's examples
pnpm screenshots:readme   # retake the README's pictures into docs/images
```

`pnpm check` checks the code and the coverage floors; `pnpm test:demo` checks the screens and accessibility.

`pnpm check` でコードとカバレッジ下限、`pnpm test:demo` で画面とアクセシビリティを検証します。

## Contributing / 参加する

See [CONTRIBUTING.md](./CONTRIBUTING.md). The commands are under [Development](#development--開発).

[CONTRIBUTING.md](./CONTRIBUTING.md) をご覧ください。コマンドは[開発](#development--開発)にあります。

Please follow the [code of conduct](./CODE_OF_CONDUCT.md). A record that makes the replay or the computer run for long, or markup that gets out of the drawing, is for the [security policy](./SECURITY.md).

[行動規範](./CODE_OF_CONDUCT.md)を守ってください。再生やコンピューターを長時間動かす記録や、描画の外に出るマークアップは[セキュリティ方針](./SECURITY.md)の対象です。

## Changes / 変更履歴

See [CHANGELOG.md](./CHANGELOG.md) for each release.

各リリースは [CHANGELOG.md](./CHANGELOG.md) をご覧ください。

## Licence / ライセンス

MIT, © John Morris. The board is drawn in code. The sounds are from [Casino Audio by
Kenney](https://kenney.nl/assets/casino-audio) (Creative Commons Zero, public domain), with
thanks, re-encoded as short WAV clips: see `sounds/CREDITS.txt`.

MIT ライセンス、© John Morris。盤はコードで描いています。効果音は [Kenney の Casino Audio](https://kenney.nl/assets/casino-audio)（Creative Commons Zero、パブリックドメイン）を短い WAV に変換したものです。感謝します。詳しくは `sounds/CREDITS.txt` をご覧ください。
