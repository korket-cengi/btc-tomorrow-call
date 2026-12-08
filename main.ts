import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MIN_CALL_LENGTH = 1;
const MAX_CALL_LENGTH = 400;

function assertCallLength(call: string): void {
  const len = [...call].length;
  if (len < MIN_CALL_LENGTH || len > MAX_CALL_LENGTH) {
    throw new Error(`call must be ${MIN_CALL_LENGTH} to ${MAX_CALL_LENGTH} characters (code points), got ${len}`);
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
