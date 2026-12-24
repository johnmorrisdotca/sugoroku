---
title: Plain HTML and CDNs
section: how-to
order: 20
description: Put a board on a plain page with one module script from jsDelivr or unpkg.
---

A page needs no build step: one module script from a CDN defines the `<sugoroku-board>` element, and the tag draws a board you can play.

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

## Notes

- Use `<script type="module">`. The package is ES modules.
- The address names the major version (`@1`), so a new major version never replaces yours by itself.
- The demo's "Put it in your page" writes the tag for the game and the board colour you choose.
