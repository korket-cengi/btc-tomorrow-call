import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

function assertCallLength(call: string): void {
  const len = [...call].length;
  if (len < 1 || len > 400) {
    throw new Error(`call must be 1 to 400 characters (code points), got ${len}`);
  }
}

function main(): void {
  const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
  const here = fileURLToPath(new URL(".", import.meta.url));
  const call = readFileSync(join(here, "call.txt"), "utf8").trim();
  assertCallLength(call);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), call + "\n", "utf8");
  if (readFileSync(join(outDir, "entry.txt"), "utf8").trim() !== call) {
    throw new Error("entry.txt mismatch");
  }
  console.log("wrote entry.txt:", call.length, "characters");
}

main();
