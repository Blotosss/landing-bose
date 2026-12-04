import sharp from 'sharp';
import { readdir, mkdir, stat } from 'node:fs/promises';
import path from 'node:path';

// Sources are exported from Figma at 2x (raw-images is ignored by git),
// the optimized responsive set goes to public/images.
const SRC = 'raw-images';
const OUT = 'public/images';

// Widths are the 1x and 2x sizes the image takes in the 320 / 744 / 1260 layouts.
const PRESETS = [
  { match: ['hero-desktop'], widths: [1260, 2520] },
  { match: ['hero-tablet'], widths: [744, 1488] },
  { match: ['hero-mobile'], widths: [320, 640] },
  { match: ['banner'], widths: [744, 1260, 1816] },
  { match: ['product-'], widths: [392, 784] },
  { match: ['category-', 'wide'], all: true, widths: [672, 1344] },
  { match: ['category-', 'narrow'], all: true, widths: [324, 648] },
  { match: ['category-', 'square'], all: true, widths: [260, 520] },
];

const FORMATS = {
  avif: (img) => img.avif({ quality: 55 }),
  webp: (img) => img.webp({ quality: 80 }),
  jpg: (img) => img.jpeg({ quality: 82, mozjpeg: true }),
};

const findPreset = (name) =>
  PRESETS.find((preset) =>
    preset.all
      ? preset.match.every((part) => name.includes(part))
      : preset.match.some((prefix) => name.startsWith(prefix))
  ) ?? { widths: [800] };

await mkdir(OUT, { recursive: true });

const files = (await readdir(SRC)).filter((file) => /\.(jpe?g|png)$/i.test(file));

let rawTotal = 0;
let optTotal = 0;

for (const file of files) {
  const name = path.parse(file).name.toLowerCase();
  const inputPath = path.join(SRC, file);

  rawTotal += (await stat(inputPath)).size;

  const { widths } = findPreset(name);
  const { width: srcWidth } = await sharp(inputPath).metadata();

  for (const width of widths.filter((size) => size <= srcWidth)) {
    for (const [ext, encode] of Object.entries(FORMATS)) {
      const outPath = path.join(OUT, `${name}-${width}.${ext}`);
      // Product shots are transparent PNGs: flatten them onto the page background.
      const img = sharp(inputPath).flatten({ background: '#ffffff' }).resize({ width });

      await encode(img).toFile(outPath);
      optTotal += (await stat(outPath)).size;
    }
  }
}

const toKb = (bytes) => `${Math.round(bytes / 1024)} KB`;

console.log(`Images: ${files.length}, source ${toKb(rawTotal)} -> optimized ${toKb(optTotal)}`);
