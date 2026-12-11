import { expect, it } from "vitest";
import { startPosition } from "./board.ts";
import { readEmbedPosition } from "./element.ts";
import { parsePosition } from "./notation.ts";
import { positionId } from "./positionId.ts";
import { VARIANT_KEYS, VARIANTS } from "./variants.ts";

it("validates complete native positions, including race reserves", () => {
  for (const variant of VARIANT_KEYS) {
    const start = startPosition(VARIANTS[variant]);
    expect(readEmbedPosition(JSON.stringify(start), variant)).toEqual(start);
  }
  expect(readEmbedPosition("4HPwATDgc/ABMA")).toEqual(startPosition(VARIANTS.backgammon));
});

it("restores the variant's starting position from a blank field and reads IDs from the side on roll", () => {
  expect(readEmbedPosition(null, "backgammon-race")).toEqual(startPosition(VARIANTS["backgammon-race"]));
  expect(readEmbedPosition(" \n ", "nackgammon")).toEqual(startPosition(VARIANTS.nackgammon));

  const position = parsePosition("white=24:1,13:5,8:3,6:5 black=24:2,13:5,8:3,6:5 bar=1,0");
  if (position === null) throw new Error("The fixture must be a valid position");
  const id = positionId(position, "black");
  expect(id).not.toBeNull();
  expect(readEmbedPosition(` ${id} `, "backgammon", "black")).toEqual(position);
  expect(readEmbedPosition(id, "backgammon", "white")).not.toEqual(position);
});

it("rejects malformed counts, pairs, totals, IDs and oversized inputs", () => {
  const start = startPosition(VARIANTS.backgammon);
  for (const value of [
    "null",
    "{}",
    "{bad}",
    "//////////////",
    JSON.stringify({ ...start, bar: [-1, 0] }),
    JSON.stringify({ ...start, off: [1, 0] }),
    JSON.stringify({ ...start, reserve: [0] }),
    " ".repeat(10001),
  ])
    expect(readEmbedPosition(value)).toBeNull();
});
