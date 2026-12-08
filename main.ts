// One Bold Line: Crypto and AI Predictions for 2027
//
// The entry is a single fixed prediction. The program validates that the
// line obeys the contest shape (one line, 1-200 characters), writes it
// exactly -- with no trailing newline -- to entry.txt in the output
// directory, and echoes it to stdout for a human running it locally.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The prediction: a concrete, checkable 2027 outcome. It names the
// mechanism (x402-style stablecoin micropayments between agents), commits
// to a settlement figure, and adds the surprising consequence that the
// first million-dollar-profit business will have no human employees.
const LINE =
  "By end of 2027, AI agents paying each other via x402-style stablecoin micropayments will settle $10B+, and the first agent-run business will clear $1M profit with zero human employees.";

// Guard the contest constraints before anything is written, so a future
// edit to LINE can never silently produce an invalid entry.
function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (/[\u0000-\u001f\u007f]/.test(line) || line !== line.trim()) {
    throw new Error("line must be a single line with no line breaks");
  }
}

validate(LINE);

// The harness points MAKEFUN_OUTPUT_DIR at its collection directory;
// /output is the documented fallback when it is not set.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

// Write the exact bytes of the line: no trailing newline. The explicit
// chmod defeats a restrictive umask so the file stays world-readable
// for the harness, whichever user it runs as.
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, LINE, { mode: 0o644 });
chmodSync(entryPath, 0o644);

// Echo to stdout with a newline, the conventional shape for a CLI.
console.log(LINE);
