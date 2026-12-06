// news-image-20261205 entry runner.
// Copies entry.png (next to this file) to <output dir>/entry.png.
// Output dir: $MAKEFUN_OUTPUT_DIR, or /output when unset (the scorer's path).
// Node 22+, standard library only. Deterministic: byte-for-byte copy.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576; // 1 MiB
const PNG_MAGIC: readonly number[] = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

const here: string = dirname(fileURLToPath(import.meta.url));
const src: string = join(here, "entry.png");
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const dest: string = join(outDir, "entry.png");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (!existsSync(src)) {
  fail(`source not found: ${src}`);
}

const srcBuf: Buffer = readFileSync(src);
if (srcBuf.length > MAX_BYTES) {
  fail(`entry.png is ${srcBuf.length} bytes, over the ${MAX_BYTES} byte limit`);
}
if (
  srcBuf.length < PNG_MAGIC.length ||
  !PNG_MAGIC.every((byte: number, i: number): boolean => srcBuf[i] === byte)
) {
  fail("entry.png is not a valid PNG (bad magic bytes)");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dest);

const destBuf: Buffer = readFileSync(dest);
if (destBuf.length !== srcBuf.length) {
  fail(`size mismatch after copy: src=${srcBuf.length} dest=${destBuf.length}`);
}
const srcHash: string = createHash("sha256").update(srcBuf).digest("hex");
const destHash: string = createHash("sha256").update(destBuf).digest("hex");
if (srcHash !== destHash) {
  fail(`sha256 mismatch after copy: src=${srcHash} dest=${destHash}`);
}

console.log(`ok: copied entry.png (${destBuf.length} bytes, sha256 ${destHash}) to ${dest}`);
