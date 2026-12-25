import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line world prediction for 2030: eerily plausible tech, eternal
// humans. 114 of 180 characters.
const line =
  "By 2030 every fridge will have opinions, every meeting will be an email, and someone will still reply-all to both.";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n");
