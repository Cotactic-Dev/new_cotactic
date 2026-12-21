// Fails if th.json and en.json differ in keys or value kinds. Array lengths may differ (e.g. line splits).
import { readFileSync } from "node:fs";

const load = (lang) => JSON.parse(readFileSync(new URL(`../src/i18n/messages/${lang}.json`, import.meta.url), "utf8"));
const kind = (v) => (Array.isArray(v) ? "array" : v === null ? "null" : typeof v);
const problems = [];

function compare(a, b, at) {
  if (kind(a) !== kind(b)) return problems.push(`${at}: th is ${kind(a)}, en is ${kind(b)}`);
  if (kind(a) === "array") {
    for (let i = 0; i < Math.min(a.length, b.length); i++) compare(a[i], b[i], `${at}[${i}]`);
    return;
  }
  if (kind(a) !== "object") return;
  for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
    if (!(key in a)) problems.push(`${at}.${key}: missing in th`);
    else if (!(key in b)) problems.push(`${at}.${key}: missing in en`);
    else compare(a[key], b[key], `${at}.${key}`);
  }
}

compare(load("th"), load("en"), "$");
if (problems.length) {
  console.error(`i18n: ${problems.length} mismatch(es)\n  ` + problems.join("\n  "));
  process.exit(1);
}
console.log("i18n: th.json and en.json match");
