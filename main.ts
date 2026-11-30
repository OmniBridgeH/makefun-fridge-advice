// Entry for the make.fun Mini "Your Fridge's Worst Advice".
// Node 22+, standard library only. Writes the single-line entry to entry.txt.

const { mkdirSync, writeFileSync } = require("node:fs");
const path = require("node:path");

// The fridge sounds like it is honestly solving a household problem, which is
// what makes the advice terrible.
const ENTRY_LINE =
  "Leave the fuzzy container in the back — that's not mold, it's a terrarium, and the kids have been asking for a pet.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), ENTRY_LINE, "utf8");