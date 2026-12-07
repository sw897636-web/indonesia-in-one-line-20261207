import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

const line = "In Raja Ampat I floated over a reef with more fish species than anywhere on Earth, and my guide just shrugged: 'This is the boring one.'";
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line, { encoding: "utf8", mode: 0o644 });
chmodSync(outFile, 0o644);
