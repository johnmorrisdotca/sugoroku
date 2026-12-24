import { mountSugoroku } from "@johnmorrisdotca/sugoroku/play";

const box = document.createElement("div");
box.style.maxWidth = "480px";
document.body.append(box);
mountSugoroku(box, { variant: "backgammon", board: "green", computer: { black: "strong" } });
