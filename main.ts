// Adulthood, Reviewed in One Sentence — make.fun entry.
// Writes one single-line store review of being an adult to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: no network, no clock, no randomness; only mkdir + write.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review: a product "feature" that technically works (the childhood dream of
// staying up late), used for the one thing adults actually do with it.
const REVIEW =
  "Adulthood, one star: the 'stay up as late as you want' feature works, but I only use it to worry about money.";

const MAX_CHARS = 160; // the gate: 1 to 160 characters, not only white space
const MAX_WORDS = 25; // the task: one sentence, at most 25 words

function assertPassesGate(text: string): void {
  const chars = Array.from(text).length; // count code points
  const bytes = Buffer.byteLength(text, "utf8");
  const words = text.trim().split(/\s+/).filter((w) => w.length > 0).length;
  if (text.trim().length === 0) throw new Error("entry is empty or only white space");
  if (chars < 1 || chars > MAX_CHARS || text.length > MAX_CHARS || bytes > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters (${bytes} bytes); the cap is ${MAX_CHARS}`);
  }
  if (words > MAX_WORDS) throw new Error(`entry is ${words} words; the cap is ${MAX_WORDS}`);
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
  if (/https?:|www\./i.test(text)) throw new Error("entry must not contain links");
}

assertPassesGate(REVIEW);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
