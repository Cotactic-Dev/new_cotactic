// Compares each locale with th.json (the source language).
//  - error: a key that exists only in the translation, or the same key holding a different kind of value
//  - note:  a key missing or "" in the translation (the site falls back to the Thai text there)
// Array lengths may differ (e.g. a heading split into a different number of lines).
import { readFileSync } from "node:fs";

const load = (lang) => JSON.parse(readFileSync(new URL(`../src/i18n/messages/${lang}.json`, import.meta.url), "utf8"));
const kind = (v) => (Array.isArray(v) ? "array" : v === null ? "null" : typeof v);
const source = load("th");
let failed = false;

for (const lang of ["en"]) {
  const errors = [];
  const untranslated = [];
  const compare = (a, b, at) => {
    if (b === undefined || b === null || b === "") return untranslated.push(at);
    if (kind(a) !== kind(b)) return errors.push(`${at}: th is ${kind(a)}, ${lang} is ${kind(b)}`);
    if (kind(a) === "array") return a.forEach((item, i) => i < b.length && compare(item, b[i], `${at}[${i}]`));
    if (kind(a) !== "object") return;
    for (const key of Object.keys(b)) if (!(key in a)) errors.push(`${at}.${key}: only in ${lang}`);
    for (const key of Object.keys(a)) compare(a[key], b[key], `${at}.${key}`);
  };
  compare(source, load(lang), "$");
  if (untranslated.length) console.log(`${lang}: ${untranslated.length} untranslated (showing Thai)\n  ` + untranslated.join("\n  "));
  if (errors.length) {
    failed = true;
    console.error(`${lang}: ${errors.length} error(s)\n  ` + errors.join("\n  "));
  }
  if (!untranslated.length && !errors.length) console.log(`${lang}: complete, matches th.json`);
}
process.exit(failed ? 1 : 0);
