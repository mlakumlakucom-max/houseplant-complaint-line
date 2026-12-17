// Houseplant's One-Line Complaint: Comedy Sprint
// One funny line: a text message from a houseplant to its owner
// after a week without water.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised for voice: a specific plant, a day count, and a guilt-trip
// punchline (the will) instead of a plain plea for water.
const ENTRY =
  "Hi. It's me, your monstera. Day 7 without water, so I've updated my will: the ficus gets my sunlight and you get the guilt.";

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry must not be empty");
  if (text !== text.trim())
    throw new Error("entry must not have leading or trailing whitespace");
  if (text.includes("\n") || text.includes("\r"))
    throw new Error("entry must be a single line");
  if (text.includes("  "))
    throw new Error("entry must not contain double spaces");
  // Hard gate: 1-160 chars total including the trailing newline.
  if (text.length + 1 > 160)
    throw new Error(`entry too long: ${text.length + 1} chars incl. newline (max 160)`);
  // Target band for this sprint: keep the joke substantial but tight.
  if (text.length < 110 || text.length > 150)
    throw new Error(`entry should be 110-150 chars, got ${text.length}`);
}

validate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");

console.log(`Wrote ${outPath}`);
console.log(`Entry (${ENTRY.length} chars, ${ENTRY.length + 1} incl. newline):`);
console.log(ENTRY);
