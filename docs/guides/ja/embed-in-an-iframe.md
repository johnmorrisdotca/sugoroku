---
title: iframe で埋め込む
section: how-to
order: 21
description: 1つの iframe で、ほかのサイトに遊べる盤を表示します。
---

埋め込み用のページは、URL の指定どおりに盤を1つ表示します。自分のページにスクリプトは要りません。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Sugoroku in an iframe</title>
  </head>
  <body>
<iframe
  src="https://johnmorrisdotca.github.io/sugoroku/embed/?variant=backgammon&amp;board=green&amp;black=strong&amp;width=480&amp;lang=en"
  title="Sugoroku: backgammon"
  width="480"
  height="982"
  loading="lazy"
  style="border: 0; max-width: 100%"
></iframe>
  </body>
</html>
```

| 指定 | 値 | 指定しないとき |
| --- | --- | --- |
| `variant` | `backgammon`、`backgammon-race`、`anti-backgammon`、`nackgammon`、`long-gammon`、`hypergammon`、`tabula` | `backgammon` |
| `board` | `green`、`blue`、`red`、`black`、`wood` | `green` |
| `black`、`white` | `random`、`greedy`、`careful`、`strong` | その側は人が指します |
| `width` | 100〜2000ピクセル | 枠の幅 |
| `lang` | `en`、`ja`、`fr` | 英語 |
| `seed` | 文字、数字、空白、アンダースコア、ピリオド、ハイフンを1〜100文字 | ランダムな出目 |

局面の図を表示する指定など、すべての指定は[双六の埋め込み（英語）](../../embeds.md)を見てください。
