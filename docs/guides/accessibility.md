---
title: "Accessibility / アクセシビリティ"
section: explanation
order: 13
description: "What the mounted board and the tag do, and where they fall short. / 置いた盤面とタグができることと、足りない点を説明します。"
---

## Accessibility / アクセシビリティ

What is done, and what is not, in the mounted board and the tag:

置いた盤面とタグで、できていることと、できていないことは次のとおりです。

- **Tap or drag.** A checker is picked up with a tap and put down with a tap on a point, or dragged; no move needs a drag, and nothing needs two fingers or a double tap. A turn may be undone until Done. The cube is offered, taken and dropped with buttons.
  <br>**タップかドラッグ**。駒を押して持ち上げ、ポイントを押して置くか、ドラッグします。ドラッグが必須の操作はなく、2本指やダブルタップも要りません。「終わり」を押すまで手番を戻せます。キューブはボタンでかけ、受け、降ります。
- **The board says what is happening.** A line under the board says whose turn it is, what the dice are, and what is wanted next ("Your roll.", "Roll the dice: the higher die goes first."), and the score and cube are a line above it. The words follow the page's `lang`.
  <br>**盤が状況を伝えます**。盤の下の行に、誰の手番か、目は何か、次に何をするか（「あなたの番です。サイコロを振ってください。」「サイコロを振ります。大きい目の方が先攻です。」など）を表示し、上の行に得点とキューブを表示します。言葉はページの `lang` に合わせます。
- **Buttons are big.** The three buttons are one size whatever they say, each at least 48 pixels high.
  <br>**大きいボタン**。3つのボタンは表示する言葉にかかわらず同じ大きさで、高さはそれぞれ48ピクセル以上です。
- **Not by colour alone.** The two sides differ in lightness, the cube and the dice show numbers, the checker picked up and the points it may go to are marked by a ring and a mark, and every point can carry its number (`numbers: true`).
  <br>**色だけに頼りません**。両者は明るさが違い、キューブとサイコロは数を表示し、持ち上げた駒と行き先は輪と印で示します。すべてのポイントに番号を表示できます（`numbers: true`）。
- **Motion.** Nothing on the board animates. Under reduced motion the computer answers at once instead of after 450 ms, and the board is steady in size, so a page does not shift as a game goes on.
  <br>**動き**。盤の上にアニメーションはありません。動きを減らす設定では、コンピューターは450ミリ秒待たずにすぐ応じます。盤の大きさは変わらないので、ゲーム中にページがずれません。
- **Contrast.** One of the four sets of checkers is `contrast`, and every colour is a CSS variable.
  <br>**コントラスト**。4組の駒の1つは `contrast` で、色はすべて CSS 変数です。
- **Without a pointer.** The engine decides every legal play (`legalPlaysOf`) and writes it in notation (`formatPlay`), so a host can offer the plays as a list or a text box. A screen reader hears the board as a drawing with a status line beside it.
  <br>**ポインターがない場合**。エンジンが合法な手をすべて決め（`legalPlaysOf`）、表記にします（`formatPlay`）。ホスト側で一覧や入力欄として用意できます。画面読み上げには、状況の行が付いた図として伝わります。
- **Known to fall short.** No keyboard play on the mounted board; the Japanese words have not been read by a native reader ([Languages](../../README.md#languages--言語)).
  <br>**足りない点**。置いた盤面はキーボードで操作できません。日本語の文言は、日本語を母語とする人の確認を受けていません（[言語](../../README.md#languages--言語)）。
