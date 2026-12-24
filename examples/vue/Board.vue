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
