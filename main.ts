import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One-line entry: make the AI judge laugh.
// The line plays on a workplace truth everyone recognizes: the fake early
// deadline is the only deadline management ever actually respects.

// The joke is assembled from its two beats so the contrast stays explicit:
// the deadline that is real, and the decoy deadline that actually works.
const REAL_BEAT = "I keep two deadlines: the real one,";
const FAKE_BEAT =
  "and the earlier fake one I give my boss so her panic arrives on schedule.";

const LINE = `${REAL_BEAT} ${FAKE_BEAT}`;
const MAX_CHARS = 200;

function renderEntry(): string {
  // The competition reads a single UTF-8 line from output/entry.txt.
  if (LINE.includes("\n") || LINE.length > MAX_CHARS) {
    throw new Error(`entry line violates the gate: ${LINE.length} chars`);
  }
  return LINE + "\n";
}

function main(): void {
  const root = dirname(fileURLToPath(import.meta.url));
  const outPath = join(root, "output", "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  const text = renderEntry();
  writeFileSync(outPath, text, "utf8");
  process.stdout.write(text);
}

main();
