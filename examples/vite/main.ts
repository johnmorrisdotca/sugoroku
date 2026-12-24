import { mountSugoroku } from "@johnmorrisdotca/sugoroku/play";

// <div id="board" style="max-width: 480px"></div>
mountSugoroku(document.getElementById("board"), {
  variant: "backgammon",
  board: "green",
  computer: { black: "strong" },
});
