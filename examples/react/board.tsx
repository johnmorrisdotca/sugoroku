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
