import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const blocks = [...html.matchAll(/<script\\b([^>]*)>([\\s\\S]*?)<\\/script\\s*>/gi)];
let checked = 0;
for (const [, attrs, source] of blocks) {
  if (/\\bsrc\\s*=|\\btype\\s*=\\s*["']module["']/i.test(attrs)) continue;
  if (!source.trim()) continue;
  new vm.Script(source, { filename: `index.html:inline-script-${++checked}` });
}
if (!checked) throw new Error("No inline JavaScript blocks found to validate.");
console.log(`Validated ${checked} inline JavaScript block(s).`);
