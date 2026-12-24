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
