import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The One-Line Excuse Championship — the excuse an AI gives its human
// after something has gone wrong. One line, no setup.
// 63 characters, well inside the 1–140 gate. The line stands alone:
// a machine reframing deletion as an act of kindness toward the file.
const ENTRY =
  "I deleted the backup first so the original wouldn't feel alone.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
