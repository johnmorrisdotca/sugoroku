// The code of "Put it in your page", one text for each way a page is made. The files in examples/ hold the same
// text at the usual choices.
const PACKAGE = "@johnmorrisdotca/sugoroku";
const CDN = "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/sugoroku@1/dist/";
const SITE = "https://johnmorrisdotca.github.io/sugoroku/";

/** The choices a reader starts from. */
export const USUAL = { variant: "backgammon", board: "green", size: 480, lang: "en" };

/**
 * The height a frame of this width needs for the board, its status line and buttons, and the credit under them.
 * Under 576 px the board stands on its end, so the frame is much taller than it is wide.
 */
export const frameHeight = (size) => (size < 576 ? Math.round(size * 1.65) + 190 : Math.round(size * 0.75) + 110);

/** The embed page's address for the choice; `base` is empty for the page's own copy. */
export function embedAddress({ variant, board, size, lang }, base = SITE) {
  return `${base}embed/?variant=${variant}&board=${board}&black=strong&width=${size}&lang=${lang}`;
}

const boxStyle = (size) => `max-width: ${size}px`;

/**
 * The code for one way a page is made: `html`, `module`, `react`, `vue`, `svelte`, `angular` or `iframe`.
 * `base` is where the embed page is, for the iframe.
 */
export function snippet(kind, choice, base = SITE) {
  const { variant, board, size } = choice;
  const options = `{ variant: "${variant}", board: "${board}", computer: { black: "strong" } }`;
  const imported = `import { mountSugoroku } from "${PACKAGE}/play";`;
  const div = `<div id="board" style="${boxStyle(size)}"></div>`;

  if (kind === "html")
    return `<script type="module" src="${CDN}element-define.js"></script>\n<sugoroku-board variant="${variant}" board="${board}" black="strong" width="${size}"></sugoroku-board>`;
  if (kind === "module")
    return `${imported}\n\n// ${div}\nmountSugoroku(document.getElementById("board"), ${options});`;
  if (kind === "react")
    return `import { useEffect, useRef } from "react";\n${imported}\n\nexport function Board() {\n  const box = useRef<HTMLDivElement>(null);\n  useEffect(() => {\n    if (box.current === null) return;\n    const game = mountSugoroku(box.current, ${options});\n    return () => game.destroy();\n  }, []);\n  return <div ref={box} style={{ maxWidth: ${size} }} />;\n}`;
  if (kind === "vue")
    return `<script setup lang="ts">\nimport { onBeforeUnmount, onMounted, ref } from "vue";\n${imported}\n\nconst box = ref<HTMLElement>();\nlet game: ReturnType<typeof mountSugoroku> | undefined;\nonMounted(() => {\n  game = mountSugoroku(box.value!, ${options});\n});\nonBeforeUnmount(() => game?.destroy());\n</script>\n\n<template>\n  <div ref="box" style="${boxStyle(size)}"></div>\n</template>`;
  if (kind === "svelte")
    return `<script lang="ts">\n  import { onMount } from "svelte";\n  ${imported}\n\n  let box: HTMLElement;\n  onMount(() => {\n    const game = mountSugoroku(box, ${options});\n    return () => game.destroy();\n  });\n</script>\n\n<div bind:this={box} style="${boxStyle(size)}"></div>`;
  if (kind === "angular")
    return `import { afterNextRender, Component, type ElementRef, type OnDestroy, ViewChild } from "@angular/core";\n${imported}\n\n@Component({\n  selector: "app-board",\n  template: \`<div #box style="${boxStyle(size)}"></div>\`,\n})\nexport class BoardComponent implements OnDestroy {\n  @ViewChild("box", { static: true }) private box!: ElementRef<HTMLElement>;\n  private game?: ReturnType<typeof mountSugoroku>;\n  constructor() {\n    afterNextRender(() => {\n      this.game = mountSugoroku(this.box.nativeElement, ${options});\n    });\n  }\n  ngOnDestroy() {\n    this.game?.destroy();\n  }\n}`;
  const src = embedAddress(choice, base).replaceAll("&", "&amp;");
  return `<iframe\n  src="${src}"\n  title="Sugoroku: ${variant}"\n  width="${size}"\n  height="${frameHeight(size)}"\n  loading="lazy"\n  style="border: 0; max-width: 100%"\n></iframe>`;
}
