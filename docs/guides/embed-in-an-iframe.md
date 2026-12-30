---
title: In an iframe
section: how-to
order: 21
description: Show a playable board in another site with one iframe.
---

The embed page draws one board from what its address says. It needs no script on your page.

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

| Setting | Values | Without it |
| --- | --- | --- |
| `variant` | `backgammon`, `backgammon-race`, `anti-backgammon`, `nackgammon`, `long-gammon`, `hypergammon`, `tabula` | `backgammon` |
| `board` | `green`, `blue`, `red`, `black`, `wood` | `green` |
| `black`, `white` | `random`, `greedy`, `careful`, `strong` | a person plays that side |
| `width` | 100 to 2000 pixels | the frame's width |
| `lang` | `en`, `ja`, `fr` | English |
| `seed` | 1 to 100 letters, digits, spaces, underscores, dots or hyphens | random dice |

See [backgammon embeds](../embeds.md) for every setting, including a drawn position.
