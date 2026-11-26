import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const line =
  "My smartwatch congratulated me on 10,000 steps. I was in a car. I accept the lie.";

// Gate: the entry must be 1-140 chars of UTF-8 text, not only whitespace, single line.
if (line.length < 1 || line.length > 140 || line.includes("\n") || line.trim().length === 0) {
  throw new Error(`line must be 1-140 chars, single line (got ${line.length})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const path = `${outDir}/entry.txt`;
writeFileSync(path, line, "utf8");
const back = readFileSync(path, "utf8");
if (back !== line) throw new Error("entry.txt does not match the line");
console.log(`wrote ${path} (${line.length} characters)`);
