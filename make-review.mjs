// Writes KANNADA-REVIEW.md: every English string next to its Kannada version.
// Run:  node make-review.mjs
import { writeFileSync } from "node:fs";
import { site, pages, photos } from "./content.js";
import { knSite, kn, knPhotos } from "./kannada.js";
const SKIP = new Set(["k", "photo", "src", "w", "h", "ratio", "url", "formAction", "email", "phone", "whatsapp", "mapQuery", "name", "logoAlt"]);
const rows = [];
const cell = (s) => String(s ?? "").replace(/\|/g, "\|").replace(/\s*\n\s*/g, " ");
function walk(en, k, path) {
  if (typeof en === "string") { if (en.trim()) rows.push([path, en, typeof k === "string" ? k : ""]); return; }
  if (Array.isArray(en)) return en.forEach((v, i) => walk(v, k?.[i], path + "[" + (i + 1) + "]"));
  if (en && typeof en === "object") for (const [key, v] of Object.entries(en)) if (!SKIP.has(key)) walk(v, k?.[key], path ? path + "." + key : key);
}
const sections = [["Site-wide (menu, buttons, footer)", site, knSite, "site"], ["Pages", pages, kn, ""], ["Photo captions and alt text", photos, knPhotos, "photos"]];
let out = "# Kannada review sheet\n\nFor a native Kannada speaker. Left: English. Right: Kannada. Please mark changes and send them back.\n\nTerms used throughout: maize = ಮೆಕ್ಕೆಜೋಳ, aflatoxin = ಅಫ್ಲಾಟಾಕ್ಸಿನ್, mould = ಬೂಷ್ಟು, godown = ಗೋದಾಮು, trader = ವ್ಯಾಪಾರಿ, poultry feed mill = ಕೋಳಿ ಆಹಾರ ಘಟಕ, FPO = ರೈತ ಉತ್ಪಾದಕ ಸಂಸ್ಥೆ (FPO), moisture meter = ತೇವಾಂಶ ಮಾಪಕ, laboratory test = ಪ್ರಯೋಗಾಲಯ ಪರೀಕ್ಷೆ, safe days = ಸುರಕ್ಷಿತ ದಿನಗಳು, batch/lot = ಲಾಟ್, pilot partner = ಪ್ರಾಯೋಗಿಕ ಪಾಲುದಾರ.\n\nWhen it is approved, set `showKannada = true` in `content.js` and run `node build.mjs`.\n";
for (const [title, en, k, p] of sections) {
  rows.length = 0; walk(en, k, p);
  out += `\n## ${title}\n\n| Where | English | Kannada |\n|---|---|---|\n` + rows.map(([w, e, t]) => `| ${cell(w)} | ${cell(e)} | ${cell(t)} |`).join("\n") + "\n";
}
writeFileSync("KANNADA-REVIEW.md", out);
console.log("Wrote KANNADA-REVIEW.md");
