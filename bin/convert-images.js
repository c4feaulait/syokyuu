import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { glob } from "glob";

const QUALITY = 80;

const files = await glob("src/assets/images/**/*.{png,jpg,jpeg}");

for (const file of files) {
  await convert(file);
}

async function convert(file) {
  const output = file.replace(/\.(png|jpe?g)$/i, ".webp");

  const source = await fs.stat(file).catch(() => null);
  const webp = await fs.stat(output).catch(() => null);

  if (source && webp && webp.mtimeMs >= source.mtimeMs) {
    return;
  }

  await sharp(file)
    .webp({ quality: QUALITY })
    .toFile(output);

  console.log(`✔ ${path.basename(output)}`);
}