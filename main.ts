// make.fun entry — "The Funniest One-Line Excuse Your Umbrella Gave
// for Vanishing in the Rain"
// (competition u-ishowspeed-the-funniest-one-line-excuse-your-07f2cf68)
//
// Writes one funny line — the umbrella's excuse, in its own voice —
// to entry.txt in $MAKEFUN_OUTPUT_DIR (fallback /output).
// Node standard library only; no network, randomness, or clock, so two
// runs produce byte-identical output.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// 137 characters, one line, ends with a period, no trailing newline.
const TEXT: string =
  "I didn't vanish—I eloped with a patio umbrella: he's taller, never folds under pressure, and nobody leaves him in a taxi after one storm.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile: string = join(outDir, "entry.txt");

// Gate, enforced before writing: UTF-8 text of 1 to 280 characters,
// not only whitespace. The brief also asks for one line only, so
// reject embedded newlines and stray edge whitespace too. Count
// Unicode code points, not UTF-16 code units, so the limit means
// characters even if the line gains an astral glyph. The brief also
// bans links and lists, so reject URL-like text and a leading list
// marker as well; the excuse itself stays exactly as written above.
const charCount: number = [...TEXT].length;
if (
  charCount < 1 ||
  charCount > 280 ||
  TEXT.trim().length === 0 ||
  TEXT !== TEXT.trim() ||
  /[\r\n]/.test(TEXT) ||
  /https?:\/\/|www\./i.test(TEXT) ||
  /^[-*•]\s/.test(TEXT)
) {
  throw new Error(
    `entry text must be one trimmed line of 1-280 non-blank characters, got ${charCount}`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, TEXT, "utf8");
chmodSync(outFile, 0o644);
