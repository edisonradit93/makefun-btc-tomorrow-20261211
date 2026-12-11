import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "BTC/USD closes above $98,500 at $99,240 on Dec 12, 2026 as +$420M daily spot ETF net inflows clear $98.5k resistance and squeeze CME shorts.";

/** Validate single-line UTF-8 entry bounds and write /output/entry.txt. */
function main(): void {
  const trimmed = CALL.trim();
  const charCount = [...trimmed].length;
  if (charCount < 1 || charCount > 160) {
    throw new Error(`Entry length ${charCount} is outside 1..160 characters`);
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("Entry must be a single line");
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), trimmed, "utf8");
}

main();
