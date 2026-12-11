//per convertire foto


import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const imagesFolder = "public/images";

const files = await fs.readdir(imagesFolder);

const pngFiles = files.filter((file) =>
  file.toLowerCase().endsWith(".png")
);

for (const file of pngFiles) {
  const inputPath = path.join(imagesFolder, file);
  const outputPath = path.join(
    imagesFolder,
    `${path.parse(file).name}.webp`
  );

  const originalSize = (await fs.stat(inputPath)).size;

  await sharp(inputPath)
    .resize({
      width: 1400,
      height: 1400,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 82 })
    .toFile(outputPath);

  const newSize = (await fs.stat(outputPath)).size;

  const reduction = (
    (1 - newSize / originalSize) * 100
  ).toFixed(1);

  console.log(
    `${file}: ${(originalSize / 1024).toFixed(0)} KB → ${(newSize / 1024).toFixed(0)} KB (-${reduction}%)`
  );
}

console.log("🌿 Conversion completed!");
