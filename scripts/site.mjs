// Builds the static demo for GitHub Pages into ./site: the page, written here from the family's
// shared header and footer, with the family's stylesheet, Sugoroku's own, the page's script, the
// compiled library and the sounds beside it, and the API reference made from the source.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { familyCssPath } from "@johnmorrisdotca/kazoku-ui/family-style";
import {
  FAMILY_EMBED_BUILDER_WORDS,
  FAMILY_SCRIPT,
  familyEmbedBuilder,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeaderHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";
import { API_CSS, apiPage } from "./api.mjs";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "sugoroku";
const ALT =
  "Sugoroku: a backgammon board drawn as SVG in the middle of a match, the doubling cube at 2 and two dice just rolled.";
const ICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%232f5d4a'/%3E%3Crect x='20' y='20' width='60' height='60' rx='12' fill='%23f3efe4'/%3E%3Cg fill='%231f2320'%3E%3Ccircle cx='38' cy='34' r='6'/%3E%3Ccircle cx='62' cy='34' r='6'/%3E%3Ccircle cx='38' cy='50' r='6'/%3E%3Ccircle cx='62' cy='50' r='6'/%3E%3Ccircle cx='38' cy='66' r='6'/%3E%3Ccircle cx='62' cy='66' r='6'/%3E%3C/g%3E%3C/svg%3E";

const seg = (name, extra = "") =>
  `<div class="fam-seg" role="group" data-say-label="${name}" id="${name}" data-testid="${name}"${extra}></div>`;
/** The line for each option row, in English and Japanese, for the family's Help switch. */
const HELP = {
  game: [
    "Choose backgammon or one of its relatives. The note below says how the game differs.",
    "バックギャモンか、その仲間のゲームを選びます。違いは下の説明に書かれています。",
  ],
  players: [
    "Who plays: two people on this screen, you against the computer as White or as Black, or the computer against itself.",
    "誰が遊ぶかを選びます（2人で交代、白か黒でコンピューターと対戦、またはコンピューター同士）。",
  ],
  match: [
    "Play a single game, a match to a number of points, or a money game.",
    "1ゲームだけ、指定した点数までの試合、またはマネーゲームで遊びます。",
  ],
  cube: [
    "Turn the doubling cube on or off. With it on, either side may double the stakes during a game.",
    "ダブリングキューブの使用をオンまたはオフにします。オンのとき、ゲーム中にどちらも賭け金を倍にできます。",
  ],
  gammons: [
    "On: a gammon, winning before the other side has borne off a checker, is worth double. Off: every win is worth one.",
    "オン: ギャモン（相手が1つも上がる前に勝つこと）は2倍です。オフ: 勝ちはどれも1倍です。",
  ],
  jacoby: [
    "The Jacoby rule, for money games: gammons and backgammons count only once the cube has been turned.",
    "ジャコビー・ルール（マネーゲーム用）: キューブが使われたあとでなければ、ギャモンとバックギャモンは加点されません。",
  ],
  beaver: [
    "On: a player who is doubled may redouble at once, a beaver, and keep the cube.",
    "オン: ダブルされた側が、すぐに倍返し（ビーバー）して、キューブを手元に残せます。",
  ],
  strength: [
    "How well the computer plays: random, greedy, careful or strong.",
    "コンピューターの強さを選びます（ランダム、欲張り、慎重、強い）。",
  ],
  boardLook: ["Choose the cloth or the colour of the board.", "盤の布や色を選びます。"],
  checkersLook: [
    "Choose the colours of the checkers. High contrast is the easiest to tell apart.",
    "駒の色を選びます。「高コントラスト」は、いちばん見分けやすい組み合わせです。",
  ],
  numbers: [
    "Show or hide the numbers of the points around the board.",
    "盤のまわりの、ポイントの番号を表示するか隠します。",
  ],
  home: [
    "Choose the side of the board where the checkers bear off: right or left.",
    "駒を上がる側（右か左）を選びます。",
  ],
  theme: ["Light, dark, or follow your device.", "明るい色、暗い色、または端末の設定に合わせます。"],
  orientation: ["The shape of the board: automatic, wide or tall.", "盤の形（自動、横長、縦長）を選びます。"],
  sound: ["Turn the sounds of the dice and the checkers on or off.", "サイコロと駒の音のオンとオフを切り替えます。"],
};
const attr = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const row = (labelKey, name, extra = "") =>
  `<div class="setup fam-row" data-help-en="${attr(HELP[labelKey][0])}" data-help-ja="${attr(HELP[labelKey][1])}"><span class="fam-label" data-say="${labelKey}"></span>${seg(name, extra)}</div>`;

const scripts = `<script>${FAMILY_SCRIPT}</script>
    <script type="module" src="kazoku-parts.js"></script>`;
const names = { name: "Sugoroku 双六", nameJa: "双六 Sugoroku" };
/** The header line of a page: the package's name and what the page shows. */
const headerOf = (what, whatJa, description, descriptionJa) =>
  pageHeaderHtml({
    en: { name: names.name, what, description },
    ja: { name: names.nameJa, what: whatJa, description: descriptionJa },
  });
const credits = pageCreditsHtml(
  {
    en: ["The rules, the board and the computer player are the Sugoroku package's own (MIT)."],
    ja: ["ルール、盤の描画、コンピューターの相手には、Sugoroku パッケージ（MIT）を使っています。"],
  },
  { href: "https://github.com/johnmorrisdotca/sugoroku/blob/main/LICENSE" },
);
const links = [
  { href: "docs/index.html", say: "pageDocs" },
  { href: "api.html", say: "pageApi" },
];
const parts = {
  header: familyHeader({ id, links }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id }),
  script: scripts,
};
const head = `${familyHead({
  id,
  title: "Sugoroku 双六 — Backgammon and its variants",
  description:
    "Play backgammon and its variants (Nackgammon, Long Gammon, Hypergammon, Tabula and more) with the doubling cube and matches to any number of points, against the computer or a friend. Free and open source, in English and Japanese.",
  ogTitle: "Sugoroku 双六 — Backgammon and its variants",
  ogDescription:
    "Backgammon, Nackgammon, Long Gammon, Hypergammon and Tabula, with the doubling cube, against the computer.",
})}
    ${thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: ALT })}
    <link rel="icon" href="${ICON}" />`;
const page = readFileSync("demo/index.html", "utf8")
  .replace("<!--family:head-->", () => head)
  .replace("<!--frame:header-->", () =>
    headerOf(
      "Backgammon",
      "バックギャモン",
      "Backgammon and its variants to play in your browser.",
      "バックギャモンと仲間のゲームを、ブラウザーで遊べます。",
    ),
  )
  .replace("<!--frame:credits-->", () => credits)
  .replace(/<!-- row:(\w+):([\w-]+) -->/g, (_match, label, name) => row(label, name))
  .replace(/<!-- family:([A-Za-z]+) -->/g, (_match, key) => parts[key]);

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
cpSync("demo", "site", { recursive: true });
cpSync("dist", "site/dist", { recursive: true });
cpSync("sounds", "site/sounds", { recursive: true });
// Use a darker muted ink over the light family background. The dark theme keeps its own ink.
writeFileSync(
  "site/family.css",
  `${readFileSync(familyCssPath(), "utf8")}
:root { --muted: #62665f; }
kazoku-page-header { margin-bottom: 12px; }
@media (max-width: 999px) { header .intro { flex-basis: 100%; } }
.card { margin-top: 24px; border: 1px solid var(--rule); border-radius: var(--radius); background: var(--surface); }
.card h2 { font-size: 1.05rem; }
.card p { color: var(--muted); font-size: 0.9rem; }
.card ~ kazoku-page-credits { display: block; margin-top: 24px; }
.embed-options { display: grid; gap: 8px; }
.embed-options fieldset { min-inline-size: 0; margin: 0; }
`,
);
writeFileSync("site/index.html", page);
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
// The API reference, made from the source: every export of every entry point.
writeFileSync("site/api.css", API_CSS);
writeFileSync(
  "site/api.html",
  apiPage({
    id,
    name: "Sugoroku",
    icon: ICON,
    header: headerOf(
      "API reference",
      "API リファレンス（英語）",
      "Every export of the Sugoroku package, with its signature and its documentation.",
      "Sugoroku パッケージのすべてのエクスポートを、シグネチャとドキュメントつきで載せています。",
    ),
    credits,
  }),
);
console.log("site/ is ready: serve it, or let the Pages workflow publish it.");

writeFileSync(
  "site/family-embed-builder.js",
  `export const FAMILY_EMBED_BUILDER_WORDS = ${JSON.stringify(FAMILY_EMBED_BUILDER_WORDS)};\nexport ${familyEmbedBuilder.toString()};\n`,
);
const builderParts = {
  builderHead: familyHead({
    id,
    title: "Sugoroku · build a backgammon embed",
    description: "Choose a playable backgammon board or an article's position and copy its embed code.",
  }),
  builderHeader: familyHeader({ id, links }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id }),
  script: scripts,
};
writeFileSync(
  "site/builder.html",
  readFileSync("demo/builder.html", "utf8")
    .replace("<!--family:head-->", () => builderParts.builderHead)
    .replace("<!--frame:header-->", () =>
      headerOf(
        "Embed builder",
        "埋め込みコードの作成",
        "Choose a board or a position and copy its embed code.",
        "盤や局面を選んで、埋め込み用のコードをコピーできます。",
      ),
    )
    .replace("<!--frame:credits-->", () => credits)
    .replace(/<!-- family:([A-Za-z]+) -->/g, (_match, key) => builderParts[key]),
);
cpSync("demo/embed", "site/embed", { recursive: true });
for (const file of ["builder.js", "builder.css"]) cpSync(`demo/${file}`, `site/${file}`);
// The two pages made to sit in another site's iframe: each has the credit line in its small form.
const embedCredits = pageCreditsHtml(
  { en: ["A board from the Sugoroku package (MIT)."], ja: ["Sugoroku パッケージ（MIT）の盤です。"] },
  { href: "https://johnmorrisdotca.github.io/sugoroku/", embed: true },
);
for (const file of ["embed/index.html", "embed/position/index.html"])
  writeFileSync(
    `site/${file}`,
    readFileSync(`demo/${file}`, "utf8").replace("<!--frame:credits-->", () => embedCredits),
  );

const bundle = (options) => build({ bundle: true, format: "esm", minify: true, logLevel: "silent", ...options });
await bundle({
  stdin: { contents: 'import "@johnmorrisdotca/kazoku-ui/page-frame/define";\n', resolveDir: process.cwd() },
  outfile: "site/page-frame.js",
});
// The demo's "Put it in your page": kazoku-ui's embed panel, filled with this package's choices and code.
await bundle({ entryPoints: ["demo/embed-panel.js"], outfile: "site/embed-panel.js", external: ["./dist/*"] });
