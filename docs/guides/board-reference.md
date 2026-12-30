---
title: "Drawing and playing / 描画とプレイ"
section: how-to
order: 10
description: "Draw the board and play on it in a page. / 盤を描き、ページで遊びます。"
---

## Drawing / 描画

```ts no-check
import { drawSugoroku, SUGOROKU_STYLE } from "@johnmorrisdotca/sugoroku/draw";

const svg = drawSugoroku(game.position, {
  variant: game.settings.variant,
  dice: { side: "white", values: [3, 1] },
  cube: { value: 2, owner: "black" },
  numbers: true,
  board: "wood",
});
```

`drawSugoroku` returns SVG text: the points, the checkers stacked on them (five, and a count
on the fifth when there are more), the bar, the trays where borne-off checkers lie, the
dice and the doubling cube. It is a separate entry, so a server that only checks a game never
loads it. Put `SUGOROKU_STYLE` in the page once (or give `style: true` to put it inside the
drawing, so it stands alone as an image).

`drawSugoroku` は SVG のテキストを返します。ポイント、積んだ駒（5個まで。それ以上は5個目に数を表示）、バー、上がった駒のトレー、サイコロ、ダブリングキューブを描きます。別のエントリーなので、ゲームを確かめるだけのサーバーは読み込みません。`SUGOROKU_STYLE` はページに一度入れます（`style: true` で描画の中に入れれば、単独の画像になります）。

- **Options:** `view` (whose home board is at the bottom), `home` (which end the trays are
  at, `left` or `right`), `orientation` (`landscape`, or `portrait`, which stands the board up:
  the better shape for a phone), `numbers` on the points, `theme` (`auto`, `light`, `dark`),
  a named `board` (`green`, `blue`, `red`, `black`, `wood`) and `checkers` (`classic`,
  `red-and-white`, `gold-and-blue`, `contrast`), and any single `colours` (every colour is a
  custom property such as `--sg-felt`, so a page can set them in its own style).
  <br>**オプション**：`view`（下側に置くホーム）、`home`（トレーの側、`left` か `right`）、`orientation`（`landscape`、またはスマートフォンに向く縦向きの `portrait`）、ポイントの `numbers`、`theme`（`auto`、`light`、`dark`）、名前付きの `board`（`green`、`blue`、`red`、`black`、`wood`）と `checkers`（`classic`、`red-and-white`、`gold-and-blue`、`contrast`）、個別の色の `colours`（色はすべて `--sg-felt` などのカスタムプロパティなので、ページの CSS でも指定できます）。
- **The box is steady.** It is the same size whatever is on the board, with or without dice,
  and a board with no cube has no rail for it, so a page never shifts as the game goes on.
  <br>**大きさは変わりません**。盤の上に何があっても、サイコロの有無にかかわらず同じ大きさです。キューブのない盤にはその枠がないため、ゲーム中にページがずれません。
- **Nothing on it can be selected, dragged or double-tapped** (`user-select: none`), and
  everything is drawn in code: no images, no fonts, no script in the drawing.
  <br>**選択、ドラッグ、ダブルタップはできません**（`user-select: none`）。すべてコードで描き、画像やフォントは使わず、描画内にスクリプトはありません。
- Every point, bar and tray carries `data-board`, `data-bar` or `data-tray` for a page to
  listen on, and `highlight` marks the checker picked up and where it may go.
  <br>各ポイント、バー、トレーには、ページでイベントを受けるための `data-board`、`data-bar`、`data-tray` があります。`highlight` は持ち上げた駒と行き先を示します。
- No branding of any kind: a site chooses its own colours.
  <br>ブランド表示はありません。色はサイトで選べます。

## Playing in a page / ページで遊ぶ

```ts no-check
import { mountSugoroku } from "@johnmorrisdotca/sugoroku/play";

const board = mountSugoroku(element, {
  variant: "nackgammon",
  rules: { points: 5, cube: true, gammons: true },
  computer: { black: "strong" },        // either side, or both, or neither
  seed: 2026,                           // the dice from a seed; left out, random
});
element.addEventListener("sugoroku-turn", (event) => console.log(event.detail.notation));
```

Tap a checker and then a point (the places it may go light up), or drag it there. A turn may
be undone move by move until Done. The cube is offered, taken and dropped with buttons. The
computer plays either side. Words are in English, Japanese and French and follow the page's `lang`.

駒を押してからポイントを押す（行き先が光ります）か、そこへドラッグします。「終わり」を押すまでは1手ずつ戻せます。キューブはボタンでかけ、受け、降ります。どちらの側もコンピューターにできます。言葉は英語、日本語、フランス語で、ページの `lang` に合わせます。

- **Dice** are rolled by a button, or (`dice: "host"`) given by the page: it hears
  `sugoroku-need-dice` and answers with `board.roll([3, 1])`.
  <br>**サイコロ**はボタンで振ります。`dice: "host"` ではページが目を渡します。`sugoroku-need-dice` を受けて `board.roll([3, 1])` で返します。
- **Events**, on the element and as callbacks: `sugoroku-roll`, `sugoroku-move`,
  `sugoroku-turn`, `sugoroku-cube` and `sugoroku-end`, each with a `detail` of the side, the
  game, the match and what happened (notation and all). `board.record()` is the match so far as
  a record a server can replay.
  <br>**イベント**は要素上とコールバックの両方で届きます。`sugoroku-roll`、`sugoroku-move`、`sugoroku-turn`、`sugoroku-cube`、`sugoroku-end` で、`detail` には側、ゲーム、試合、起きたこと（表記を含む）があります。`board.record()` はそれまでの試合を、サーバーで再生できる記録として返します。
- **Sounds** (`sound: true`): a checker set down or hit, the dice and the cube turning, as short
  CC0 clips from Kenney's Casino Audio pack in the package's `sounds/` folder; give
  `sound: { dice: "/my/dice.wav" }` to serve your own.
  <br>**効果音**（`sound: true`）：駒を置く・ヒットする音、サイコロとキューブの音です。パッケージの `sounds/` フォルダーにある、Kenney の Casino Audio の短い CC0 の音を使います。`sound: { dice: "/my/dice.wav" }` で自分の音に替えられます。
- **The box is steady**, the three buttons keep one size and place, and the board stands up in
  a narrow page (`orientation: "auto"`).
  <br>**大きさは変わりません**。3つのボタンは同じ大きさと位置のままで、幅の狭いページでは盤が縦向きになります（`orientation: "auto"`）。
- A board is also a **tag**, `<sugoroku-board>` (`@johnmorrisdotca/sugoroku/element/define`),
  with the options as attributes: `variant`, `points`, `cube`, `crawford`, `jacoby`, `beaver`,
  `gammons`, `preset`, `seed`, `dice`, `white` and `black` (a strength for a side the computer
  plays), `board`, `checkers`, `theme`, `home`, `view`, `numbers`, `orientation`, `controls`,
  `drag`, `auto-end`, `sound`, `computer-delay` and `lang`; and the board's methods. The class
  alone is `@johnmorrisdotca/sugoroku/element`.
  <br>盤面は**タグ** `<sugoroku-board>`（`@johnmorrisdotca/sugoroku/element/define`）としても使えます。オプションは属性で指定します。`variant`、`points`、`cube`、`crawford`、`jacoby`、`beaver`、`gammons`、`preset`、`seed`、`dice`、`white` と `black`（コンピューターが指す側の強さ）、`board`、`checkers`、`theme`、`home`、`view`、`numbers`、`orientation`、`controls`、`drag`、`auto-end`、`sound`、`computer-delay`、`lang` です。盤面のメソッドも使えます。クラスだけなら `@johnmorrisdotca/sugoroku/element` です。

## For developers / 開発者向け

### What a developer gets / 開発者にとっての利点

- **Typed results**, with a doc comment on every export. Every function is pure and returns new values; the recorder and the mounted board are the two things that keep state.
  <br>**型の付いた結果**。すべてのエクスポートに説明コメントがあります。関数はどれも純粋で新しい値を返します。状態を持つのはレコーダーと置いた盤面の2つだけです。
- **No dependencies.** ES modules, an entry per concern, and `sideEffects` set so that only the define entry has an effect.
  <br>**依存パッケージはありません**。ES モジュールで、役割ごとにエントリーがあります。`sideEffects` により、副作用があるのは define のエントリーだけです。
- **Where it runs.** See [Browser support](../../README.md#browser-support--対応ブラウザー).
  <br>**動作する環境**。[対応ブラウザー](../../README.md#browser-support--対応ブラウザー)をご覧ください。

The cookbook, with the output of each example, is under [Examples](../../README.md#examples--使用例).

出力付きの使い方の例は[使用例](../../README.md#examples--使用例)にあります。

### Embed builder / 埋め込みビルダー

Choose a playable board or a position, set the size and check the preview. Under **The code**, choose Custom element, iframe, ES module, React 19, Vue, Svelte, Angular, Plain HTML or iframe URL. **Copy code** copies the selected tab. **Copy a link to this board** saves your settings and tab in the link. **Start again** resets the settings for the current board or position. You can also open the embed page or read the docs there.

遊べる盤か局面を選び、表示の大きさを決めてプレビューを確認します。**コード**の下で、カスタム要素、iframe、ESモジュール、React 19、Vue、Svelte、Angular、HTML、iframe URLから選びます。**コードをコピー**で選んだタブのコードをコピーできます。**この盤へのリンクをコピー**で設定とタブをリンクに残せます。**最初からやり直す**で今の盤や局面の設定を初期値に戻せます。ここから埋め込みページやドキュメントも開けます。

[Build a playable board or position](https://johnmorrisdotca.github.io/sugoroku/builder.html) and copy its embed code. The board adds `size` (small/medium/large), pixel `width`, spoken `label` and host `options`. Attributes reflect to properties; `game`, `match` and all board methods remain. `beaver` assignment changes the rule while `beaver()` retains its action.

[遊べる盤面や局面を作り](https://johnmorrisdotca.github.io/sugoroku/builder.html)、埋め込みコードをコピーできます。盤面には `size`（small/medium/large）、ピクセル指定の `width`、読み上げ用の `label`、ホスト側の `options` があります。属性はプロパティに反映され、`game`、`match` と盤面のすべてのメソッドもそのまま使えます。`beaver` への代入は規則を変え、`beaver()` は本来の操作をします。

`<sugoroku-position position="4HPwATDgc/ABMA" turn="white" size="small">` shows a GNU position ID or JSON position. Its structured `value`, drawing `options`, custom tags and all host formats are described in [the embed guide](../embeds.md).

`<sugoroku-position position="4HPwATDgc/ABMA" turn="white" size="small">` は、GNU の局面 ID または JSON の局面を表示します。構造化した `value`、描画の `options`、独自のタグ名、対応するすべてのホスト形式は[埋め込みガイド](../embeds.md)で説明しています。
