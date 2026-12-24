---
title: React, Vue, Svelte and Angular
section: how-to
order: 23
description: Put a playable board in a React, Vue, Svelte or Angular component.
---

Each component makes the board when it is on the page and takes it away when it goes. Importing the package where there is no page, as on a server, is safe.

## React

```tsx
import { mountSugoroku } from "@johnmorrisdotca/sugoroku/play";
import { useEffect, useRef } from "react";

export function Board() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (box.current === null) return;
    const game = mountSugoroku(box.current, { variant: "backgammon", board: "green", computer: { black: "strong" } });
    return () => game.destroy();
  }, []);
  return <div ref={box} style={{ maxWidth: 480 }} />;
}
```

```tsx
import { createRoot } from "react-dom/client";
import { Board } from "./board";

createRoot(document.getElementById("app")!).render(<Board />);
```

## Vue

```vue
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { mountSugoroku } from "@johnmorrisdotca/sugoroku/play";

const box = ref<HTMLElement>();
let game: ReturnType<typeof mountSugoroku> | undefined;
onMounted(() => {
  game = mountSugoroku(box.value!, { variant: "backgammon", board: "green", computer: { black: "strong" } });
});
onBeforeUnmount(() => game?.destroy());
</script>

<template>
  <div ref="box" style="max-width: 480px"></div>
</template>
```

```ts no-check
import { createApp } from "vue";
import Board from "./Board.vue";

createApp(Board).mount("#app");
```

```js no-check
import vue from "@vitejs/plugin-vue";

export default { plugins: [vue()] };
```

## Svelte

```svelte
<script lang="ts">
  import { onMount } from "svelte";
  import { mountSugoroku } from "@johnmorrisdotca/sugoroku/play";

  let box: HTMLElement;
  onMount(() => {
    const game = mountSugoroku(box, { variant: "backgammon", board: "green", computer: { black: "strong" } });
    return () => game.destroy();
  });
</script>

<div bind:this={box} style="max-width: 480px"></div>
```

```ts no-check
import { mount } from "svelte";
import Board from "./Board.svelte";

mount(Board, { target: document.getElementById("app")! });
```

## Angular

```ts no-check
import { afterNextRender, Component, type ElementRef, type OnDestroy, ViewChild } from "@angular/core";
import { mountSugoroku } from "@johnmorrisdotca/sugoroku/play";

@Component({
  selector: "app-board",
  template: `<div #box style="max-width: 480px"></div>`,
})
export class BoardComponent implements OnDestroy {
  @ViewChild("box", { static: true }) private box!: ElementRef<HTMLElement>;
  private game?: ReturnType<typeof mountSugoroku>;
  constructor() {
    afterNextRender(() => {
      this.game = mountSugoroku(this.box.nativeElement, {
        variant: "backgammon",
        board: "green",
        computer: { black: "strong" },
      });
    });
  }
  ngOnDestroy() {
    this.game?.destroy();
  }
}
```

```ts no-check
import "@angular/compiler";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { BoardComponent } from "./board.component";

void bootstrapApplication(BoardComponent, { providers: [provideZonelessChangeDetection()] });
```
