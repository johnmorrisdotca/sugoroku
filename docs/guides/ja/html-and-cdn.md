---
title: 素の HTML と CDN
section: how-to
order: 20
description: jsDelivr か unpkg のスクリプト1つで、素のページに盤を置きます。
---

ビルドは要りません。CDN のモジュールスクリプト1つで `<sugoroku-board>` 要素が使えるようになり、タグを書くと遊べる盤が表示されます。

## jsDelivr

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Sugoroku from jsDelivr</title>
  </head>
  <body>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/sugoroku@1/dist/element-define.js"></script>
<sugoroku-board variant="backgammon" board="green" black="strong" width="480"></sugoroku-board>
  </body>
</html>
```

## unpkg

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Sugoroku from unpkg</title>
  </head>
  <body>
<script type="module" src="https://unpkg.com/@johnmorrisdotca/sugoroku@1/dist/element-define.js"></script>
<sugoroku-board variant="backgammon" board="green" black="strong" width="480"></sugoroku-board>
  </body>
</html>
```

## 注意

- `<script type="module">` を使います。このパッケージは ES モジュールです。
- URL にはメジャーバージョン（`@1`）を書きます。次のメジャーバージョンに勝手に切り替わることはありません。
- デモの「自分のページに入れる」でゲームと盤の色を選ぶと、そのタグが表示されます。
