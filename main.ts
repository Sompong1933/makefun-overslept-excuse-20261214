// The Funniest Excuse You Overslept With — make.fun entry
// Writes one excuse (1-120 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node 22, no dependencies, deterministic.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A tiny hostage negotiation, not an alarm failure: plastic castle,
// 3:12 a.m. snack demands, talks collapsing at dawn — and so does he.
const line =
  "My goldfish banged his plastic castle at 3:12 a.m. for snacks; talks collapsed at dawn, and so did I, mid-treaty.";

if (!line.trim() || [...line].length > 120) {
  throw new Error(`excuse must be 1-120 chars, got ${[...line].length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

if (readFileSync(outPath, "utf8") !== line) {
  throw new Error("entry.txt does not match the validated excuse");
}
console.log(line);
console.log(`[${[...line].length} chars]`);
