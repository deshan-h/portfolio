import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

sharp.cache(false);

const directories = [
  path.join(process.cwd(), 'public'),
  path.join(process.cwd(), 'src', 'assets')
];

const MAX_SIZE_BYTES = 200 * 1024;
const SKIP_FILES = new Set(['favicon.png', 'og-image.png']);

async function processImages() {
  for (const dir of directories) {
    if (!fs.existsSync(dir)) continue;

    const files = fs.readdirSync(dir);

    for (const file of files) {
      const lower = file.toLowerCase();
      const isRaster =
        lower.endsWith('.jpg') ||
        lower.endsWith('.jpeg') ||
        lower.endsWith('.png') ||
        lower.endsWith('.webp');
      if (!isRaster || SKIP_FILES.has(lower)) continue;

      const filePath = path.join(dir, file);

      try {
        const stat = fs.statSync(filePath);
        if (stat.size <= MAX_SIZE_BYTES) {
          console.log(`Skipping ${file} (Already optimized: ${(stat.size / 1024).toFixed(1)} KB)`);
          continue;
        }

        console.log(`Compressing ${file} (${(stat.size / 1024).toFixed(1)} KB)...`);

        const inputBuffer = fs.readFileSync(filePath);
        const pipeline = sharp(inputBuffer).resize({ width: 1400, withoutEnlargement: true });
        let outputBuffer;

        if (lower.endsWith('.webp')) {
          outputBuffer = await pipeline.webp({ quality: 80 }).toBuffer();
        } else if (lower.endsWith('.png')) {
          outputBuffer = await pipeline.png({ quality: 82, compressionLevel: 9 }).toBuffer();
        } else {
          outputBuffer = await pipeline.jpeg({ quality: 80, progressive: true }).toBuffer();
        }

        fs.writeFileSync(filePath, outputBuffer);
        console.log(`Optimized ${file} -> ${(outputBuffer.length / 1024).toFixed(1)} KB`);
      } catch (err) {
        console.error(`Failed to process ${file}:`, err);
      }
    }
  }
}

processImages().then(() => console.log('All images processed!'));
