// Deterministic entry runner for news-image-20261127 (Friday 27 November 2026).
// Zero external dependencies; runs under Node 22+ standard library only.
// Copies the verified 1024x1024 broadsheet image to /output/entry.png
// (or MAKEFUN_OUTPUT_DIR/entry.png for local testing).

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_IMAGE_BYTES = 1_048_576; // 1 MiB gate limit
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const JPEG_SOI = Buffer.from([0xff, 0xd8]);

function verifyImageFile(sourcePath: string): void {
  const stats = statSync(sourcePath);
  if (stats.size <= 0 || stats.size > MAX_IMAGE_BYTES) {
    throw new Error(`entry.png size out of bounds: ${stats.size} bytes (max ${MAX_IMAGE_BYTES})`);
  }
  const header = readFileSync(sourcePath).subarray(0, 8);
  const isPng = header.subarray(0, 8).equals(PNG_SIGNATURE);
  const isJpeg = header.subarray(0, 2).equals(JPEG_SOI);
  if (!isPng && !isJpeg) {
    throw new Error('entry.png does not carry a valid PNG or JPEG header');
  }
}

function main(): void {
  const repoDir = dirname(fileURLToPath(import.meta.url));
  const sourceImage = join(repoDir, 'entry.png');
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const destinationImage = join(outputDir, 'entry.png');

  verifyImageFile(sourceImage);
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourceImage, destinationImage);
}

main();
