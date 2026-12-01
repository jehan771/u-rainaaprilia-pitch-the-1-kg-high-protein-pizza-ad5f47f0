// Pitch the 1 kg High-Protein Pizza — make.fun program/v1 entry.
//
// Writes one short pitch (a single line of plain text) to /output/entry.txt.
// Self-contained: no network, no file reads, no environment secrets.
// The text is a fixed constant, so every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "A whole kilo of pizza with 112 g of protein — and it tastes like the real thing. " +
  "The dough is 200 g Greek yogurt kneaded with 200 g self-raising flour; on top, " +
  "smoky tomato sauce, 200 g garlicky chicken breast and 120 g low-fat mozzarella. " +
  "Fifteen minutes at 220°C and it comes out crisp, golden and bubbling, a full kilo " +
  "of proper pizza that hits your protein goal in one sitting. " +
  "Supermarket ingredients, home oven, tonight.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 600 characters,
// not only white space. Fail loudly (exit 1) instead of shipping a bad file.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 600) {
  console.error(`entry length ${chars} chars is outside the 1-600 gate`);
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  console.error("entry is only white space");
  process.exit(1);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${chars} chars to ${outPath}`);
