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
