// Front page for Saturday 5 December 2026 — news-image-20261205.
//
// The finished page lives next to this file as entry.png. This runner
// checks it is a genuine PNG inside the 1 MiB cap, copies it into the
// output directory as entry.png, and then proves the copy matches the
// original byte for byte. Node 22 or newer, standard library only, so
// running it twice always produces the same file.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// First eight bytes every PNG file starts with.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const SIZE_CAP = 1024 * 1024;

function die(reason: string): never {
  console.error(`error: ${reason}`);
  process.exit(1);
}

function digestOf(data: Buffer): string {
  return createHash('sha256').update(data).digest('hex');
}

const folder = dirname(fileURLToPath(import.meta.url));
const source = join(folder, 'entry.png');
const targetDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const target = join(targetDir, 'entry.png');

if (!existsSync(source)) die(`cannot find ${source}`);

const picture = readFileSync(source);
if (picture.length < PNG_MAGIC.length || !picture.subarray(0, 8).equals(PNG_MAGIC)) {
  die(`${source} is not a PNG file`);
}
if (picture.length > SIZE_CAP) {
  die(`${source} is ${picture.length} bytes, above the 1 MiB cap`);
}

const fingerprint = digestOf(picture);
mkdirSync(targetDir, { recursive: true });
copyFileSync(source, target);

const written = readFileSync(target);
if (written.length !== picture.length || digestOf(written) !== fingerprint) {
  die(`the copy at ${target} does not match ${source}`);
}
if (!written.subarray(0, 8).equals(PNG_MAGIC)) {
  die(`the copy at ${target} lost its PNG signature`);
}
console.log(`ok: copied entry.png (${picture.length} bytes, sha256 ${fingerprint}) to ${target}`);
