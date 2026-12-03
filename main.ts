import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
// A loyal router guards the household and its late-night secrets.
const line = 'She asked who he\'d been texting at 3 a.m.; I said software updates, because a router never betrays the one who knows its password.';
const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputFile = join(outputDir, "entry.txt");
try {
  mkdirSync(outputDir, { recursive: true });
} catch {}
try {
  chmodSync(outputFile, 0o644);
} catch {}
try {
  writeFileSync(outputFile, line + "\n", "utf8");
} catch {
  try {
    chmodSync(outputFile, 0o644);
    writeFileSync(outputFile, line + "\n", "utf8");
  } catch {}
}
try {
  chmodSync(outputFile, 0o644);
} catch {}
