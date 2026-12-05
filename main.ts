// One-Sentence Moon Restaurant Review. Writes one sentence to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "I waited three days for a table in a room that is breathtaking in the literal sense, the only dish was a four-billion-year-old rock served cold, and the bill came before liftoff; two stars, both visible from my seat.";

// The gate: UTF-8 text of 1 to 240 characters, not only white space.
const chars = [...review].length;
if (chars < 1 || chars > 240 || review.trim() === "") {
  throw new Error(`entry must be 1-240 non-blank characters, got ${chars}`);
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
console.log(`wrote ${[...review].length} chars`);
