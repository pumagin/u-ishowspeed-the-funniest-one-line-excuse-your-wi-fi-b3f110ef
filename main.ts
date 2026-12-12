import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Blame your cat: at 9:04 she parked her tail over both antennas, her belly on my warm vents, and my little green light blinked SOS before I fainted mid-Zoom like a Victorian lady in a corset.";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const configured = process.env.MAKEFUN_OUTPUT_DIR;
const outputDir = !configured
  ? join(repoRoot, "out")
  : isAbsolute(configured)
    ? configured
    : resolve(repoRoot, configured);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
