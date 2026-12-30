import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import { SUGOROKU_BOARD_NAMES, SUGOROKU_CHECKER_SET_NAMES } from "./dist/colours.js";
import {
  readEmbedPosition,
  SUGOROKU_DRAW_OPTION_KEYS,
  SUGOROKU_EMBED_OPTION_KEYS,
  SUGOROKU_POSITION_OPTION_KEYS,
  SugorokuBoard,
  SugorokuPosition,
} from "./dist/element.js";
import { DEFAULT_RULES, PRESETS, STRENGTHS, settingsFor, VARIANT_KEYS, VERSION } from "./dist/index.js";
import { SUGOROKU_STRINGS } from "./dist/strings.js";
import "./dist/element-define.js";
import { FAMILY_EMBED_BUILDER_WORDS, familyEmbedBuilder } from "./family-embed-builder.js";

const words = {
  en: {
    ...FAMILY_EMBED_BUILDER_WORDS.en,
    pageDocs: "Docs",
    pageApi: "API",
    pitch: "Choose a playable backgammon board or an article's position, preview it and copy its embed code.",
    name: "Sugoroku is a Japanese name for a board game played with dice.",
    nameLink: "About the name",
    foot: "The setup is in the link. No play or personal data is stored.",
    makerBoard: "A playable board",
    makerBoardSays: "Backgammon and its variants, played by people or the computer.",
    makerPosition: "A board position",
    makerPositionSays: "A GNU position ID or a JSON position, drawn for an article.",
    copyLink: "Copy a link to this board",
    onlyDifferent: "The code includes the game, the size and settings that differ from the defaults.",
    credit: "Sugoroku is open source under the MIT licence.",
    badSettings: "These rules or position cannot be played or drawn. Check the selected options.",
  },
  ja: {
    ...FAMILY_EMBED_BUILDER_WORDS.ja,
    pageDocs: "ドキュメント",
    pageApi: "API",
    pitch:
      "遊べる双六の盤、または記事に載せる局面を選び、プレビューを確認して、ページに埋め込むコードをコピーできます。",
    name: "「双六」はサイコロを使うボードゲームの名前です。",
    nameLink: "名前について",
    foot: "設定はリンクに入ります。プレイや個人情報は保存しません。",
    makerBoard: "遊べる盤",
    makerBoardSays: "バックギャモンとその種類を、人またはコンピューターで遊べます。",
    makerPosition: "局面",
    makerPositionSays: "GNUの局面ID、またはJSONの局面を記事用に描きます。",
    copyLink: "この盤へのリンクをコピー",
    onlyDifferent: "コードには、ゲーム、表示の大きさと、初期値と異なる設定が入ります。",
    credit: "Sugoroku は MIT ライセンスのオープンソースです。",
    badSettings: "このルールや局面では遊べないか、表示できません。選んだ設定を確認してください。",
  },
};
const both = (name) => ({ board: name, position: name });
const row = (id, kind, en, ja, extra = {}) => ({
  id,
  kind,
  group: "game",
  names: { board: id },
  say: { en: { label: en[0], help: en[1] }, ja: { label: ja[0], help: ja[1] } },
  ...extra,
});
const option = (id, kind, en, ja, extra = {}) =>
  row(id, kind, en, ja, { group: "look", names: { ...both(id), mount: id, draw: id }, ...extra });
const options = [
  row(
    "variant",
    "choice",
    ["Variant", "A native backgammon rule set."],
    ["種類", "バックギャモンのルールを選びます。"],
    {
      default: "backgammon",
      choices: VARIANT_KEYS,
      names: { ...both("variant"), mount: "variant", draw: "variant" },
      control: "select",
      choiceLabels: Object.fromEntries(
        ["en", "ja", "fr"].map((lang) => [
          lang,
          Object.fromEntries(VARIANT_KEYS.map((key) => [key, SUGOROKU_STRINGS[lang][`variant_${key}`]])),
        ]),
      ),
    },
  ),
  row(
    "preset",
    "choice",
    ["Preset", "A named match; takes priority over variant and rules."],
    ["プリセット", "名前のある対局です。種類とルールより優先します。"],
    { choices: PRESETS.map((p) => p.key), control: "select", names: { board: "preset", mount: "preset" } },
  ),
  row(
    "points",
    "number",
    ["Match points", "0 is money play; 1 is a single game."],
    ["対局の点数", "0はマネープレイ、1は1ゲームです。"],
    { default: 1, range: { min: 0, max: 100, step: 1 } },
  ),
  ...["cube", "crawford", "jacoby", "beaver", "gammons"].map((id, at) =>
    row(
      id,
      "boolean",
      [
        ["Doubling cube", "Play with the doubling cube, except in a one-point game."],
        ["Crawford rule", "One game without the cube after a player reaches match point."],
        ["Jacoby rule", "Money play only; needs cube and gammons."],
        ["Beavers", "Money play only; needs the cube."],
        ["Gammons", "Score gammons and backgammons."],
      ][at],
      [
        ["ダブリングキューブ", "1点のゲームを除き、ダブリングキューブを使います。"],
        ["クロフォード・ルール", "マッチポイントに達した後の1ゲームではキューブを使いません。"],
        ["ジャコビー・ルール", "マネープレイのみです。キューブとギャモンが必要です。"],
        ["ビーバー", "マネープレイのみです。キューブが必要です。"],
        ["ギャモン", "ギャモンとバックギャモンの点数を数えます。"],
      ][at],
      { default: id === "crawford" },
    ),
  ),
  row(
    "seed",
    "text",
    [
      "Seed",
      "Optional dice seed. Open and iframe links take up to 100 letters, digits, spaces, underscores, dots or hyphens.",
    ],
    [
      "シード",
      "出目を決めます。指定は任意です。埋め込みページを開くときやiframeを使うときは、文字、数字、空白、アンダースコア、ピリオド、ハイフンを100文字まで使えます。",
    ],
    { names: { board: "seed", mount: "seed" } },
  ),
  row(
    "dice",
    "choice",
    ["Dice source", "The board's button, or dice supplied by host code."],
    ["サイコロの出所", "盤のボタン、または埋め込み先のコードから渡す出目です。"],
    {
      default: "button",
      choices: ["button", "host"],
      names: { board: "dice", mount: "dice" },
      choiceLabels: { ja: { button: "盤のボタン", host: "埋め込み先" } },
    },
  ),
  ...["white", "black"].map((id) =>
    row(
      id,
      "choice",
      [id === "white" ? "White player" : "Black player", "A person or a computer strength."],
      [id === "white" ? "白のプレイヤー" : "黒のプレイヤー", "人、またはコンピューターの強さを選びます。"],
      {
        default: "human",
        choices: ["human", ...STRENGTHS],
        choiceLabels: { ja: { human: "人", random: "ランダム", greedy: "貪欲", careful: "慎重", strong: "強い" } },
      },
    ),
  ),
  row(
    "computer-delay",
    "number",
    ["Computer pause", "Milliseconds between actions."],
    ["コンピューターの間隔", "動作の間隔をミリ秒で指定します。"],
    {
      default: 450,
      range: { min: 0, max: 2000, step: 50 },
      names: { board: "computer-delay", mount: "computerDelay" },
    },
  ),
  ...["controls", "drag", "auto-end", "sound"].map((id, at) =>
    row(
      id,
      "boolean",
      [
        ["Controls", "Show game buttons and status."],
        ["Drag", "Allow dragging as well as tapping."],
        ["Automatic turn end", "Finish a played-out turn automatically."],
        ["Sound", "Use the package's sounds."],
      ][at],
      [
        ["操作ボタン", "ゲームのボタンと状況を表示します。"],
        ["ドラッグ", "タップに加えてドラッグも使えます。"],
        ["自動で手番を終える", "すべての手を指したら、手番を自動で終えます。"],
        ["音", "パッケージの音を使います。"],
      ][at],
      { default: ["controls", "drag"].includes(id), names: { board: id, mount: { "auto-end": "autoEnd" }[id] ?? id } },
    ),
  ),
  row(
    "position",
    "text",
    ["Position", "A 14-character GNU ID, or complete JSON position data."],
    ["局面", "14文字のGNU局面ID、または完全なJSONの局面データです。"],
    { names: { position: "position" } },
  ),
  row(
    "turn",
    "choice",
    ["On roll", "The side on roll encoded by a GNU ID."],
    ["手番", "GNU局面IDで手番となる側です。"],
    {
      default: "white",
      choices: ["white", "black"],
      names: { position: "turn" },
      choiceLabels: { ja: { white: "白", black: "黒" } },
    },
  ),
  option("board", "choice", ["Board", "The native board surfaces."], ["テーブルの色", "盤の色を選びます。"], {
    default: "green",
    choices: SUGOROKU_BOARD_NAMES,
  }),
  option("checkers", "choice", ["Checkers", "The native checker colours."], ["駒の色", "駒の色を選びます。"], {
    default: "classic",
    choices: SUGOROKU_CHECKER_SET_NAMES,
    control: "select",
    choiceLabels: {
      ja: { classic: "標準", "red-and-white": "赤と白", "gold-and-blue": "金と青", contrast: "高コントラスト" },
    },
  }),
  option(
    "home",
    "choice",
    ["Home end", "Trays at the left or right."],
    ["上がり側", "トレーを左または右に置きます。"],
    { default: "right", choices: ["left", "right"], choiceLabels: { ja: { left: "左", right: "右" } } },
  ),
  option("view", "choice", ["View", "White, black or automatic view."], ["視点", "白、黒、または自動の視点です。"], {
    default: "auto",
    choices: ["auto", "white", "black"],
    choiceLabels: { ja: { auto: "自動", white: "白", black: "黒" } },
  }),
  option(
    "numbers",
    "boolean",
    ["Point numbers", "Show point numbers."],
    ["ポイントの番号", "ポイントの番号を表示します。"],
    { default: false },
  ),
  option(
    "orientation",
    "choice",
    ["Orientation", "Automatic, portrait or landscape."],
    ["向き", "自動、縦向き、横向きから選びます。"],
    {
      default: "auto",
      choices: ["auto", "portrait", "landscape"],
      choiceLabels: { ja: { auto: "自動", portrait: "縦向き", landscape: "横向き" } },
    },
  ),
  option(
    "theme",
    "choice",
    ["Theme", "Light, dark or the device's preference."],
    ["配色", "明るい配色・暗い配色、または端末の設定に合わせます。"],
    { default: "auto", choices: ["auto", "light", "dark"] },
  ),
  option("size", "choice", ["Display size", "Small, medium or large."], ["表示の大きさ", "小・中・大を選びます。"], {
    default: "medium",
    choices: ["small", "medium", "large"],
    names: both("size"),
  }),
  option(
    "width",
    "number",
    ["Width", "Pixels, fitting a narrower parent."],
    ["幅", "ピクセルで指定します。狭い表示枠にも収まります。"],
    { range: { min: 200, max: 1000, step: 10 }, names: both("width") },
  ),
  option(
    "lang",
    "choice",
    ["Language", "Controls and spoken board descriptions."],
    ["読み上げる言語", "操作ボタンと盤面の読み上げに使います。"],
    { choices: ["en", "ja", "fr"], names: { ...both("lang"), mount: "language" } },
  ),
  option(
    "label",
    "text",
    ["Spoken label", "An optional screen-reader label."],
    ["読み上げる名前", "スクリーンリーダー用の名前です。指定は任意です。"],
    { names: { ...both("label"), draw: "label" } },
  ),
];
for (const option of options) {
  if (option.names.draw !== undefined) option.names.positionOptions = option.names.draw;
  if (option.id === "position") option.names.positionOptions = "position";
}
const leftOut = {
  "mount.rules": "The rules fields compose native rules; presets take priority.",
  "mount.computer": "White and black compose the native computer choices.",
  "draw.dice": "Structured dice and spent flags belong to position host options.",
  "draw.cube": "A static doubling cube and owner belong to position host options.",
  "draw.style": "Position style is on by default; hosts may disable it when supplying their own style.",
};
for (const name of ["colours", "names", "match", "onRoll", "onMove", "onTurn", "onCube", "onEnd"])
  leftOut[`mount.${name}`] = "Custom colours, names, structured match data and callbacks belong to options.";
for (const name of ["colours", "highlight"])
  leftOut[`draw.${name}`] = "Custom colours and structured highlights belong to host drawing options.";
for (const [name, reason] of Object.entries(leftOut))
  if (name.startsWith("draw.")) leftOut[name.replace("draw.", "positionOptions.")] = reason;
leftOut["positionOptions.onChange"] = "Host callbacks belong to options; native events carry the same position.";
function problem(maker, settings) {
  try {
    if (maker === "position")
      return (
        readEmbedPosition(settings.position ?? null, settings.variant ?? "backgammon", settings.turn ?? "white") ===
        null
      );
    const preset = PRESETS.find((p) => p.key === settings.preset);
    const rules = { ...DEFAULT_RULES };
    for (const name of ["points", "cube", "crawford", "jacoby", "beaver", "gammons"])
      if (settings[name] !== undefined) rules[name] = settings[name];
    settingsFor(preset?.variant ?? settings.variant ?? "backgammon", preset?.rules ?? rules);
    return false;
  } catch {
    return true;
  }
}
let mounted;
const page = globalThis.familyLanguage({
  id: "sugoroku",
  words,
  onChange: () => {
    docsLink();
    mounted?.draw();
  },
});
const heights = {};
const key = (maker, settings) => JSON.stringify([maker, settings]);
const makers = {};
for (const name of ["board", "position"])
  makers[name] = {
    names: name,
    element: name,
    tag: `sugoroku-${name}`,
    embed: name === "board" ? "embed/" : "embed/position/",
    required: ["variant", "size"],
    description: name === "board" ? "makerBoardSays" : "makerPositionSays",
    formats: ["element", "iframe", "module", "react", "vue", "svelte", "angular", "html", "url"],
    width: 640,
    height: (settings) => heights[key(name, settings)] ?? 1600,
  };
const panel = document.getElementById("bld-embed");
const copy = panel.shadowRoot.querySelector('[part="copy"]');
const open = panel.shadowRoot.querySelector('[part="open"]');
const builder = familyEmbedBuilder({
  id: "sugoroku",
  packageName: "@johnmorrisdotca/sugoroku",
  major: VERSION.split(".")[0],
  site: "https://johnmorrisdotca.github.io/sugoroku/",
  title: "Sugoroku · backgammon board",
  titleJa: "双六の盤の埋め込み",
  credits: ({ lang }) => words[lang].credit,
  options,
  leftOut,
  groups: {
    game: { en: "The game or position", ja: "ゲームと局面の設定" },
    look: { en: "Presentation", ja: "表示の設定" },
  },
  makers,
  code: ({ maker, format, settings, embedAddress }) => {
    const frame = format === "iframe" || format === "url";
    const seed = settings.seed ?? "";
    const badSeed = maker === "board" && seed !== "" && !/^[\p{L}\p{N} _.-]{1,100}$/u.test(seed);
    copy.disabled = problem(maker, settings) || (frame && badSeed);
    if (copy.disabled || badSeed) {
      panel.openHref = "";
      return copy.disabled ? null : undefined;
    }
    const frameSettings = settings.lang === undefined ? { ...settings, lang: page.lang } : settings;
    panel.openHref = embedAddress(options, frameSettings, maker);
    if (frame && frameSettings !== settings) return builder.codeFor(maker, format, options, frameSettings);
    return undefined;
  },
});
builder.validateCoverage({
  board: SugorokuBoard.observedAttributes,
  position: SugorokuPosition.observedAttributes,
  mount: SUGOROKU_EMBED_OPTION_KEYS,
  draw: SUGOROKU_DRAW_OPTION_KEYS,
  positionOptions: SUGOROKU_POSITION_OPTION_KEYS,
});
mounted = builder.mount({
  words,
  language: () => page,
  initial: {
    board: { variant: "backgammon", size: "medium", lang: page.lang },
    position: { variant: "backgammon", size: "medium", lang: page.lang },
  },
  renderPreview: ({ maker, stage, attrs, settings, note, say }) => {
    // Keep the family builder's controls visible in sections when it redraws an option group.
    for (const group of document.querySelectorAll("#bld-groups > details")) {
      const section = document.createElement("section");
      section.className = group.className;
      section.dataset.group = group.dataset.group;
      const heading = document.createElement("h2");
      const [summary, controls] = group.children;
      heading.textContent = summary.textContent;
      section.append(heading, controls);
      group.replaceWith(section);
    }
    if (problem(maker, settings)) {
      note.textContent = say("badSettings");
      return {
        destroy() {
          // No preview was mounted.
        },
      };
    }
    const board = globalThis.document.createElement(`sugoroku-${maker}`);
    for (const [name, value] of attrs) board.setAttribute(name, value);
    const measure = () => {
      heights[key(maker, settings)] = Math.ceil(board.getBoundingClientRect().height) + 160;
      mounted?.refreshCode();
    };
    board.addEventListener("sugoroku-load", measure);
    stage.append(board);
    const observer = new globalThis.ResizeObserver(measure);
    observer.observe(board);
    return {
      destroy() {
        observer.disconnect();
        board.remove();
      },
    };
  },
});

// A click can finish a pending edit after the browser has already pressed Copy or Open.
panel.addEventListener(
  "click",
  (event) => {
    if (copy.disabled && event.composedPath().includes(copy)) event.stopPropagation();
    if (open.hidden && event.composedPath().includes(open)) event.preventDefault();
  },
  true,
);

function docsLink() {
  const href = page.lang === "ja" ? "docs/ja/index.html" : "docs/index.html";
  panel.docsHref = href;
  for (const link of document.querySelectorAll('header [data-say="pageDocs"]')) link.setAttribute("href", href);
}
docsLink();
