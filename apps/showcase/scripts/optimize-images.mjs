import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SPECS = {
  hero: {
    widths: [
      { w: 1600, h: 900, maxBytes: 180 * 1024 },
      { w: 800, h: 450, maxBytes: 85 * 1024 },
    ],
  },
  infographic: {
    widths: [
      { w: 1600, h: 1200, maxBytes: 120 * 1024 },
      { w: 800, h: 600, maxBytes: 60 * 1024 },
    ],
  },
  card: {
    widths: [{ w: 800, h: 600, maxBytes: 60 * 1024 }],
  },
};

function classifyImage(baseName) {
  if (baseName === 'hero') return 'hero';
  if (baseName.startsWith('info-')) return 'infographic';
  return 'card';
}

async function encodeWithinBudget(inputPath, width, height, maxBytes, fitMode) {
  const qualities = [72, 62, 52, 42, 34, 26];
  let bestBuffer = null;

  for (const quality of qualities) {
    const buffer = await sharp(inputPath)
      .resize(width, height, { fit: fitMode, position: 'centre', background: { r: 245, g: 245, b: 245, alpha: 1 } })
      .webp({ quality, effort: 5 })
      .toBuffer();

    bestBuffer = buffer;
    if (buffer.byteLength <= maxBytes) {
      return { buffer, quality };
    }
  }

  return { buffer: bestBuffer, quality: qualities[qualities.length - 1] };
}

async function main() {
  const [inputDir, outputDir] = process.argv.slice(2);
  if (!inputDir || !outputDir) {
    console.error('Usage: node scripts/optimize-images.mjs <inputDir> <outputDir>');
    process.exit(1);
  }

  const entries = await fs.readdir(inputDir, { withFileTypes: true });
  for (const group of entries) {
    if (!group.isDirectory()) continue;
    const srcGroupDir = path.join(inputDir, group.name);
    const outGroupDir = path.join(outputDir, group.name);
    await fs.mkdir(outGroupDir, { recursive: true });

    const files = await fs.readdir(srcGroupDir);
    for (const file of files) {
      if (!/\.(png|jpe?g|webp)$/i.test(file)) continue;
      const baseName = file.replace(/\.[^.]+$/, '');
      const kind = classifyImage(baseName);
      const spec = SPECS[kind];
      const fitMode = kind === 'infographic' ? 'contain' : 'cover';
      const srcPath = path.join(srcGroupDir, file);

      for (const variant of spec.widths) {
        const outName = `${baseName}-${variant.w}.webp`;
        const outPath = path.join(outGroupDir, outName);
        const { buffer, quality } = await encodeWithinBudget(
          srcPath,
          variant.w,
          variant.h,
          variant.maxBytes,
          fitMode,
        );
        await fs.writeFile(outPath, buffer);
        const kb = (buffer.byteLength / 1024).toFixed(1);
        const budgetKb = (variant.maxBytes / 1024).toFixed(0);
        console.log(`${group.name}/${outName}: ${kb} KB (budget <= ${budgetKb} KB, q=${quality})`);
      }
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
