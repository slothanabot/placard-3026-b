// Placard from 3026 — account B (Slothana / keen-panda-72) entry.
// Writes one deadpan museum wall card, a single sentence, to entry.txt.
// Deterministic: no input, no clock, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLACARD =
  "Microwave oven, 2026: a steel box that heated meals by bombarding them with invisible light, announced each one with three beeps, and whose clock, set correctly exactly twice a year, blinked 12:00 for the rest of its service life.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLACARD, "utf8");
console.log(`wrote ${PLACARD.length} chars to ${join(outDir, "entry.txt")}`);
