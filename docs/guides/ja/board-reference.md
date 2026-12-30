---
title: "描画とプレイ"
section: how-to
order: 10
description: "盤を描き、ページで遊びます。"
---

## 描画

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

`drawSugoroku` は SVG のテキストを返します。ポイント、積んだ駒（5個まで。それ以上は5個目に数を表示）、バー、上がった駒のトレー、サイコロ、ダブリングキューブを描きます。別のエントリーなので、ゲームを確かめるだけのサーバーは読み込みません。`SUGOROKU_STYLE` はページに一度入れます（`style: true` で描画の中に入れれば、単独の画像になります）。

- **オプション**：`view`（下側に置くホーム）、`home`（トレーの側、`left` か `right`）、`orientation`（`landscape`、またはスマートフォンに向く縦向きの `portrait`）、ポイントの `numbers`、`theme`（`auto`、`light`、`dark`）、名前付きの `board`（`green`、`blue`、`red`、`black`、`wood`）と `checkers`（`classic`、`red-and-white`、`gold-and-blue`、`contrast`）、個別の色の `colours`（色はすべて `--sg-felt` などのカスタムプロパティなので、ページの CSS でも指定できます）。
- **大きさは変わりません**。盤の上に何があっても、サイコロの有無にかかわらず同じ大きさです。キューブのない盤にはその枠がないため、ゲーム中にページがずれません。
- **選択、ドラッグ、ダブルタップはできません**（`user-select: none`）。すべてコードで描き、画像やフォントは使わず、描画内にスクリプトはありません。
- 各ポイント、バー、トレーには、ページでイベントを受けるための `data-board`、`data-bar`、`data-tray` があります。`highlight` は持ち上げた駒と行き先を示します。
- ブランド表示はありません。色はサイトで選べます。

## ページで遊ぶ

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

駒を押してからポイントを押す（行き先が光ります）か、そこへドラッグします。「終わり」を押すまでは1手ずつ戻せます。キューブはボタンでかけ、受け、降ります。どちらの側もコンピューターにできます。言葉は英語、日本語、フランス語で、ページの `lang` に合わせます。

- **サイコロ**はボタンで振ります。`dice: "host"` ではページが目を渡します。`sugoroku-need-dice` を受けて `board.roll([3, 1])` で返します。
- **イベント**は要素上とコールバックの両方で届きます。`sugoroku-roll`、`sugoroku-move`、`sugoroku-turn`、`sugoroku-cube`、`sugoroku-end` で、`detail` には側、ゲーム、試合、起きたこと（表記を含む）があります。`board.record()` はそれまでの試合を、サーバーで再生できる記録として返します。
- **効果音**（`sound: true`）：駒を置く・ヒットする音、サイコロとキューブの音です。パッケージの `sounds/` フォルダーにある、Kenney の Casino Audio の短い CC0 の音を使います。`sound: { dice: "/my/dice.wav" }` で自分の音に替えられます。
- **大きさは変わりません**。3つのボタンは同じ大きさと位置のままで、幅の狭いページでは盤が縦向きになります（`orientation: "auto"`）。
- 盤面は**タグ** `<sugoroku-board>`（`@johnmorrisdotca/sugoroku/element/define`）としても使えます。オプションは属性で指定します。`variant`、`points`、`cube`、`crawford`、`jacoby`、`beaver`、`gammons`、`preset`、`seed`、`dice`、`white` と `black`（コンピューターが指す側の強さ）、`board`、`checkers`、`theme`、`home`、`view`、`numbers`、`orientation`、`controls`、`drag`、`auto-end`、`sound`、`computer-delay`、`lang` です。盤面のメソッドも使えます。クラスだけなら `@johnmorrisdotca/sugoroku/element` です。

## 開発者向け

### 開発者にとっての利点

- **型の付いた結果**。すべてのエクスポートに説明コメントがあります。関数はどれも純粋で新しい値を返します。状態を持つのはレコーダーと置いた盤面の2つだけです。
- **依存パッケージはありません**。ES モジュールで、役割ごとにエントリーがあります。`sideEffects` により、副作用があるのは define のエントリーだけです。
- **動作する環境**。[対応ブラウザー](../../../README.md#browser-support--対応ブラウザー)をご覧ください。

出力付きの使い方の例は[使用例](../../../README.md#examples--使用例)にあります。

### 埋め込みビルダー

遊べる盤か局面を選び、表示の大きさを決めてプレビューを確認します。**コード**の下で、カスタム要素、iframe、ESモジュール、React 19、Vue、Svelte、Angular、HTML、iframe URLから選びます。**コードをコピー**で選んだタブのコードをコピーできます。**この盤へのリンクをコピー**で設定とタブをリンクに残せます。**最初からやり直す**で今の盤や局面の設定を初期値に戻せます。ここから埋め込みページやドキュメントも開けます。

[遊べる盤面や局面を作り](https://johnmorrisdotca.github.io/sugoroku/builder.html)、埋め込みコードをコピーできます。盤面には `size`（small/medium/large）、ピクセル指定の `width`、読み上げ用の `label`、ホスト側の `options` があります。属性はプロパティに反映され、`game`、`match` と盤面のすべてのメソッドもそのまま使えます。`beaver` への代入は規則を変え、`beaver()` は本来の操作をします。

`<sugoroku-position position="4HPwATDgc/ABMA" turn="white" size="small">` は、GNU の局面 ID または JSON の局面を表示します。構造化した `value`、描画の `options`、独自のタグ名、対応するすべてのホスト形式は[埋め込みガイド](../../embeds.md)で説明しています。
