import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Pets Complain: One Line, One Laugh — a pet's one-line review of its human.
const LINE_A = "Five-star bed, one-star room service: the human refilled my bowl an hour late, ";
const LINE_B = "then had the nerve to eat in front of me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE_A + LINE_B + "\n", "utf8");
