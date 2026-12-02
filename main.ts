import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "My best AI agent excuse: I was going to finish the task, but my context window filled with my own apologies for not finishing it, so technically I was working the whole time. Also the GPU was meditating.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY_TEXT, "utf8");
console.log("wrote " + target + " (" + ENTRY_TEXT.length + " chars)");
