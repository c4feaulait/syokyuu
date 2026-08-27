import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { watch } from "chokidar";

const QUALITY = 80;

console.log("👀 Watching images...");

const watcher = watch("src/assets/images", {
  ignoreInitial: false,
});

watcher.on("ready", () => {
  console.log("✅ Ready");
});

watcher.on("all", async (event, file) => {
  // 追加・更新以外は無視
  if (event !== "add" && event !== "change") return;

  // JPG・PNG以外は無視（生成したWebPもここで除外）
  if (!/\.(png|jpe?g)$/i.test(file)) return;

  await convert(file);
});

async function convert(file) {
  const output = file.replace(/\.(png|jpe?g)$/i, ".webp");

  try {
    const source = await fs.stat(file).catch(() => null);
    const webp = await fs.stat(output).catch(() => null);

    // 元画像より新しいWebPがあれば変換しない
    if (source && webp && webp.mtimeMs >= source.mtimeMs) {
      console.log(`⏭ Skip ${path.basename(file)}`);
      return;
    }

    await sharp(file)
      .webp({ quality: QUALITY })
      .toFile(output);

    console.log(`✔ Created ${path.basename(output)}`);
  } catch (err) {
    console.error(`❌ Failed: ${file}`);
    console.error(err);
  }
}