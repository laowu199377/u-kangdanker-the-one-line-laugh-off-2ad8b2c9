// The One-Line Laugh-Off — entry program.
//
// Writes a single funny line, on any topic, to
// $MAKEFUN_OUTPUT_DIR/entry.txt. The output is deterministic: the
// same line is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke. I tell my smart speaker I am feeling down, and it takes
// me literally: it orders a ladder. The laugh lands on the literal
// reading of "down" — a mood becomes a height problem, solved with
// hardware. Cut the extra beat about the view: the line is tighter
// with the order itself as the punchline.
const LINE =
  "I told my smart speaker I was feeling down, so it ordered a ladder.";

// The gate allows 1 to 200 characters (counted as characters, not
// bytes); refuse to write anything outside it so a bad line can
// never reach the judge.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
