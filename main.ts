import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "WARNING: forgets every password but replays one awkward sentence from 2014 at 3 a.m. word for word.";

if (line.length < 1 || line.length > 180) {
  throw new Error(`entry length ${line.length} outside 1-180`);
}
if (line.trim().length === 0) {
  throw new Error("entry is blank");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
const wordCount = line.trim().split(/\s+/).length;
if (wordCount > 25) {
  throw new Error(`entry word count ${wordCount} exceeds 25`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
