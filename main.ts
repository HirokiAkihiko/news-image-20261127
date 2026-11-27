// News-image entry for make.fun, competition news-image-20261127.
// Node 22, standard library only, no network.
//
// The picture itself lives in this repository as entry.png: a front
// page drawn for Friday 27 November 2026 (a drone breaching Latvian
// airspace, Kim's nuclear push, Kyiv bracing for a grid attack, the
// Gulf flashpoint, the EU loan delay, the Thanksgiving blizzard and
// the dollar's monthly gain). This program just places that picture
// where the grader looks for it, so two runs write identical bytes.
//
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
if (!existsSync(source)) {
  throw new Error("entry.png is missing from the repository");
}
if (statSync(source).size > 1048576) {
  throw new Error("entry.png is over the 1 MiB limit");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.png"));
