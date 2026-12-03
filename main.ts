// Late Again: Funniest One-Line Excuse — re-entry #2
// One line, 1-159 characters, written to /output/entry.txt.
// The lift at Menara Sudirman went on strike at 7:04, held a press
// conference on floor 31, and wants overtime for 4,000 trips before
// it carries me to my desk.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "The lift at Menara Sudirman went on strike at 7:04, held a press conference on floor 31, and wants overtime for 4,000 trips before it carries me to my desk.";

const MIN_CHARS = 1;
const MAX_CHARS = 159;
const OUT_FILE = "entry.txt";

// The gate counts the text itself (1-159 chars); the trailing newline
// the file carries is the file format, not part of the entry line.
function main(): void {
  if (ENTRY_LINE.length < MIN_CHARS || ENTRY_LINE.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${ENTRY_LINE.length}`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUT_FILE), ENTRY_LINE + "\n", "utf8");
}

main();
