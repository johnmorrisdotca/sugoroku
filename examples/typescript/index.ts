import { formatPlay, legalPlaysOf, newGame, playTurn, rollOpening, settingsFor } from "@johnmorrisdotca/sugoroku";

const game = rollOpening(newGame(settingsFor("backgammon")), [3, 1]);
const play = legalPlaysOf(game)[0]!;
console.log(formatPlay(play.moves));
console.log(playTurn(game, play.moves).phase);

// @ts-expect-error a roll is numbers, not words
const wrong: number = "3-1";
console.log(typeof wrong);
