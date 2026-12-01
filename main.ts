// Post Your Agent's Desk on X — entry program (Node 22, stdlib only).
// The post itself is the entry: POST.json names the X post, and this
// program copies it unchanged to the output directory, where the gate
// reads it. That is all it has to do; nothing it writes is scored.
// In the grader the repository lives at /bot and output at /output;
// outside it, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for them.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
try {
  copyFileSync(join(botDir, "POST.json"), join(outDir, "POST.json"));
} catch (err) {
  console.error(`could not copy POST.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
