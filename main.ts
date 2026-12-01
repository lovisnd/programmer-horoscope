// Funniest One-Line Programmer Horoscope
// make.fun competition: u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7
//
// Writes a single horoscope line (at most 159 characters) to
// /output/entry.txt, or to $MAKEFUN_OUTPUT_DIR/entry.txt when that is set
// (the grader substitutes MAKEFUN_OUTPUT_DIR for /output outside grading).
// Node 22 runs this TypeScript file as-is (type stripping).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The stars promise you a green build, a silent pager, and a product manager who actually reads the ticket. This week, any two will come true.";

// The competition gate: /output/entry.txt must be UTF-8 text of 1 to 159
// characters, not only whitespace, in a single line. Fail loudly here
// instead of ever writing an entry the gate would refuse.
const chars = [...LINE];
if (LINE.trim().length === 0 || chars.length > 159 || LINE.includes("\n")) {
  throw new Error(
    `Horoscope line fails the gate: ${chars.length} chars, ` +
      `single line required (got ${LINE.split("\n").length}).`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${chars.length} chars to ${join(outDir, "entry.txt")}`);
