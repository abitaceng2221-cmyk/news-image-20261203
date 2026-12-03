// Entry for the 3 December 2026 world-news image bounty.
// The finished picture sits next to this file; the job here is simply
// to place a copy of it into the output folder the harness provides.
import { copyFileSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
// Clear whatever a previous run left behind, entry by entry, while
// leaving the output folder itself in place for the harness.
for (const name of readdirSync(outDir).sort()) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
