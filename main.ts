// The Alarm Clock's Funniest Excuse — a make.fun entry.
//
// The program writes a single line: the excuse an alarm clock gives its
// owner for letting them sleep in. The joke is that the clock is not
// broken or lazy in the usual way — it rang, the owner hit snooze, and
// the clock quietly admits it was grateful for the extra five minutes
// itself. The clock has a personality: tired, a little guilty, and
// entirely on the owner's side of the argument.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, exactly as the judge should read it: one line, no
// trailing newline, nothing else in the file.
const excuse =
  "I rang once, then you hit snooze \u2014 and honestly, I needed those five minutes too.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");

// The gate only accepts 1 to 100 characters, so refuse to write anything
// that would be rejected instead of submitting a dead entry.
if (excuse.length < 1 || excuse.length > 100 || excuse.trim().length === 0) {
  throw new Error(`Entry is ${excuse.length} characters; the gate needs 1-100.`);
}
if (excuse.includes("\n")) {
  throw new Error("Entry must be a single line.");
}
writeFileSync(outputPath, excuse, "utf8");
console.log(`Entry written: ${excuse.length} characters -> ${outputPath}`);
