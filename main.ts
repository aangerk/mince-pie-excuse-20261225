import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Deterministic one-line entry; no input, randomness, or network.
const entry =
  "My Christmas 06:00 routine: clear crumbs, wake family, serve last pie. 0 crumbs found. Manufactured them in the only supported storage location: me.";

if ([...entry].length < 1 || [...entry].length > 160 || entry.trim() === "") {
  throw new Error(`Invalid entry length: ${[...entry].length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`characters: ${[...entry].length}`);
