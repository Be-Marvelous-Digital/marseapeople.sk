import { mkdir, readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.join(import.meta.dirname, '..');
const SOURCE_DIR = path.join(ROOT, 'public', 'images');
const OUTPUT_DIR = path.join(ROOT, 'public', '_img');
const SOURCE_EXT = /\.(jpe?g|png|webp)$/i;
const CHUNK = 6;
const WIDTHS = JSON.parse(await readFile(path.join(ROOT, 'src', 'image-widths.json'), 'utf8'));

async function listImages(dir) {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true });
  return entries
    .filter((entry) => entry.isFile() && SOURCE_EXT.test(entry.name))
    .map((entry) => path.join(entry.parentPath, entry.name));
}

async function isFresh(source, target) {
  const [sourceStat, targetStat] = await Promise.all([
    stat(source),
    stat(target).catch(() => null),
  ]);
  return targetStat !== null && targetStat.mtimeMs >= sourceStat.mtimeMs;
}

async function buildVariants(source) {
  const relative = path.relative(SOURCE_DIR, source).replace(SOURCE_EXT, '.webp');
  const results = await Promise.all(
    WIDTHS.map(async (width) => {
      const target = path.join(OUTPUT_DIR, String(width), relative);
      if (await isFresh(source, target)) return 0;
      await mkdir(path.dirname(target), { recursive: true });
      await sharp(source)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 75 })
        .toFile(target);
      return 1;
    }),
  );
  return results.reduce((sum, value) => sum + value, 0);
}

const images = await listImages(SOURCE_DIR);
const chunks = Array.from({ length: Math.ceil(images.length / CHUNK) }, (_, index) =>
  images.slice(index * CHUNK, (index + 1) * CHUNK),
);
const written = await chunks.reduce(
  async (total, chunk) =>
    (await total) +
    (await Promise.all(chunk.map(buildVariants))).reduce((sum, value) => sum + value, 0),
  Promise.resolve(0),
);

console.log(`image variants: ${images.length} images, ${written} files written`);
