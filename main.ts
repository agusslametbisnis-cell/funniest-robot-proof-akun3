// Funniest "I'm Not a Robot" Proof Wins — entry for
// make.fun competition u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8
//
// Writes ONE sentence (<= 25 words, <= 250 characters) proving the writer
// is a human to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I once argued with a self-checkout machine for ten minutes, lost, and still apologized to it on my way out.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 250
// characters, not only white space, holding a single sentence of at most
// 25 words. Refuse to write an entry that would fail it instead of
// submitting a dead line.
if (LINE.length < 1 || LINE.length > 250) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-250`);
}
const words = LINE.trim().split(/\s+/).length;
if (words > 25) {
  throw new Error(`entry line is ${words} words, must be at most 25`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}
// One sentence: exactly one sentence-ending mark, at the end.
if ((LINE.match(/[.!?]/g) ?? []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry must be a single sentence");
}
// Clean line: no leading/trailing or double spaces.
if (LINE !== LINE.trim() || LINE.includes("  ")) {
  throw new Error("entry must not have leading/trailing or double spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
