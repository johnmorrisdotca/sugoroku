// The demo's "Put it in your page": kazoku-ui's embed panel, filled with the games, the board colours and the code.
// The panel starts from the game the page is showing and follows it, named in <html data-chosen>.
import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import { SUGOROKU_BOARD_NAMES } from "./dist/colours.js";
import { VARIANT_KEYS } from "./dist/index.js";
import { SUGOROKU_STRINGS } from "./dist/strings.js";
import { embedAddress, snippet, USUAL } from "./snippets.js";

const WORDS = {
  en: {
    title: "Put it in your page",
    text: "Choose a game, then take the code for your page.",
    board: "Board",
    size: "Size",
    boards: { green: "Green", blue: "Blue", red: "Red", black: "Black", wood: "Wood" },
    credit: "Sugoroku is open source under the MIT licence.",
  },
  ja: {
    title: "自分のページに入れる",
    text: "ゲームを選ぶと、ページ用のコードをコピーできます。",
    board: "盤の色",
    size: "サイズ",
    boards: { green: "緑", blue: "青", red: "赤", black: "黒", wood: "木目" },
    credit: "Sugoroku は MIT ライセンスのオープンソースです。",
  },
};

const panel = document.getElementById("embed-panel");
const boards = document.getElementById("embed-board");
const lang = () => (document.documentElement.lang === "ja" ? "ja" : "en");
const choices = { ...USUAL };
let followed = null;
let size = USUAL.size;
const sizes = document.getElementById("embed-size");

const now = () => ({ ...choices, size, lang: lang() });
const nameOf = (variant, language) => SUGOROKU_STRINGS[language][`variant_${variant}`];

/** The picture the code makes: the board itself, ready to play. */
function preview() {
  const at = now();
  const board = document.createElement("sugoroku-board");
  for (const [name, value] of [
    ["variant", at.variant],
    ["board", at.board],
    ["black", "strong"],
    ["lang", at.lang],
  ])
    board.setAttribute(name, value);
  board.style.cssText = `display: block; width: 100%; max-width: ${at.size}px`;
  return board;
}

function refresh() {
  const at = now();
  const words = WORDS[at.lang];
  document.getElementById("put-title").textContent = words.title;
  document.getElementById("put-text").textContent = words.text;
  document.getElementById("embed-board-label").textContent = words.board;
  boards.replaceChildren(
    ...SUGOROKU_BOARD_NAMES.map((name) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.value = name;
      button.textContent = words.boards[name];
      button.setAttribute("aria-pressed", String(name === at.board));
      button.addEventListener("click", () => {
        choices.board = name;
        refresh();
      });
      return button;
    }),
  );
  document.getElementById("embed-size-label").textContent = words.size;
  for (const button of sizes.querySelectorAll("button"))
    button.setAttribute("aria-pressed", String(Number(button.dataset.value) === size));
  panel.setAttribute("lang", at.lang);
  panel.setAttribute("size", String(size));
  panel.items = VARIANT_KEYS.map((id) => ({
    id,
    label: nameOf(id, at.lang),
    words: `${nameOf(id, "en")} ${nameOf(id, "ja")}`,
  }));
  panel.value = at.variant;
  panel.openHref = embedAddress(at, "");
  panel.update();
}

/** The page's game, taken up when it changes. */
function follow() {
  const said = document.documentElement.dataset.chosen;
  if (said === undefined || said === followed) return;
  followed = said;
  choices.variant = said;
}

panel.addEventListener("kazoku-embedchange", ({ detail }) => {
  if (detail.reason === "pick") choices.variant = detail.value;
  if (detail.reason === "pick") refresh();
});
for (const button of sizes.querySelectorAll("button"))
  button.addEventListener("click", () => {
    size = Number(button.dataset.value);
    refresh();
  });
panel.generate = ({ kind, size, preview: picture }) => snippet(kind, { ...now(), size }, picture ? "" : undefined);
panel.preview = ({ kind }) => (kind === "iframe" ? undefined : preview());
panel.credits = () => WORDS[lang()].credit;
new MutationObserver(() => {
  follow();
  refresh();
}).observe(document.documentElement, { attributeFilter: ["lang", "data-chosen"] });
follow();
refresh();
