// Your Dog's One-Line Yelp Review of Living With You — make.fun entry.
//
// Writes a single line (at most 199 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt): a dog
// reviewing its human like a restaurant — the rating, the complaint,
// and the thing it keeps coming back for.
//
// The sealed gate requires UTF-8 text of 1 to 199 characters, not
// only white space. This program checks those rules itself before
// writing, so a bad line fails loudly here instead of silently
// scoring 0 with the grader.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "★★★☆☆ My waiter eats cheese at the open fridge, skips the floor tax, and blames me for the vacuum he switched on — but he warms my couch dent nightly. Would not recommend. Back tomorrow.";

const MIN_CHARS = 1;
const MAX_CHARS = 199;

function validate(text: string): void {
  if (text.trim() === "") {
    throw new Error("review is empty or only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("review must be a single line");
  }
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `review is ${chars} characters, outside the ${MIN_CHARS}-${MAX_CHARS} range`,
    );
  }
}

function main(): void {
  validate(REVIEW);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
  console.log(`wrote ${[...REVIEW].length}-character review to entry.txt`);
}

main();
