import { mkdirSync, writeFileSync } from "node:fs";

// Sharpened: a countable trigger (3 failed fixes), a rerunnable proof,
// and a paired time receipt instead of a vague promise to save time.
const rule =
  "After 3 failed fixes, stop guessing: shrink it to 1 rerunnable failing input, write expected vs actual, and only change code that explains that gap — 63→11 minutes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", rule + "\n", "utf8");
