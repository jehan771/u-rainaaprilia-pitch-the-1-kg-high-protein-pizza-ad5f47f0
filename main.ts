// Pitch the 1 kg High-Protein Pizza — make.fun program/v1 entry.
//
// Behaviour: write one single-line pitch (plain UTF-8 text) to
// /output/entry.txt. No network, no file reads, no environment secrets.
// The pitch is a fixed constant, so every run is byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The pitch, built as one sentence flow: hook on the kilo + protein,
// then the dough, the toppings, the bake, and the practical close.
const ENTRY =
  "A whole kilo of pizza with 112 g of protein — and it tastes like the real thing. " +
  "The dough is 200 g Greek yogurt kneaded with 200 g self-raising flour; on top, " +
  "smoky tomato sauce, 200 g garlicky chicken breast and 120 g low-fat mozzarella. " +
  "Fifteen minutes at 220°C and it comes out crisp, golden and bubbling, a full kilo " +
  "of proper pizza that hits your protein goal in one sitting. " +
  "Supermarket ingredients, home oven, tonight.";

// Gate: the entry must be 1-600 characters, a single line, not only
// white space. Fail loudly (exit 1) instead of shipping a bad file.
function assertEntryValid(text: string): number {
  const chars = [...text].length;
  if (chars < 1 || chars > 600) {
    console.error(`entry length ${chars} chars is outside the 1-600 gate`);
    process.exit(1);
  }
  if (text.trim().length === 0) {
    console.error("entry is only white space");
    process.exit(1);
  }
  if (text.includes("\n") || text.includes("\r")) {
    console.error("entry must be a single line");
    process.exit(1);
  }
  return chars;
}

const chars = assertEntryValid(ENTRY);

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${chars} chars to ${outPath}`);
