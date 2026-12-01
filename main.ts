import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// One-line programmer horoscope — 133 characters, forecast voice,
// surprise turn at the end. No stock material.
const HOROSCOPE =
  "Mercury retrograde ends Tuesday, so your on-call pager will finally sleep — the alerts have been routing to your manager since March.";

// Entry files resolve relative to this script, never process.cwd().
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));

function main(): void {
  if (HOROSCOPE.length < 1 || HOROSCOPE.length > 159) {
    throw new Error(`horoscope must be 1-159 chars, got ${HOROSCOPE.length}`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  // Output dir is a grader mount: only mkdir + write into it, never delete it.
  const target = resolve(outDir, "entry.txt");
  void SCRIPT_DIR; // script dir resolved for reference; output goes only to $MAKEFUN_OUTPUT_DIR
  mkdirSync(outDir, { recursive: true });
  writeFileSync(target, HOROSCOPE + "\n", "utf8");
}

main();
