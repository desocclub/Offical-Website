// Run with `node scripts/prepare-event-images.mjs` after adding or updating event images.
// Originals in src/assets/ stay untouched. Event pages serve these pre-sized WebP derivatives.
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const PAST_EVENTS_FILE = path.resolve('lib/data/pastEventsData.ts');
const ASSETS_ROOT = path.resolve('src/assets');
const OUTPUT_ROOT = path.resolve('public/images/events');

async function collectEventImagePaths() {
  const source = await fs.readFile(PAST_EVENTS_FILE, 'utf8');
  const seen = new Set();
  const paths = [];

  for (const match of source.matchAll(/from\s+'@\/(src\/assets\/[^']+)'/g)) {
    const rel = match[1];
    if (seen.has(rel)) continue;
    seen.add(rel);
    paths.push(rel);
  }

  // Fallback: if pastEventsData.ts has already been migrated to /images/events/*.webp,
  // re-generate from matching originals in src/assets/.
  if (paths.length === 0) {
    for (const match of source.matchAll(/['"]\/images\/events\/([^'"]+)\.webp['"]/g)) {
      const baseRel = match[1];
      const candidateDirs = [path.dirname(path.join(ASSETS_ROOT, baseRel))];
      const targetStem = path.basename(baseRel).toLowerCase();
      for (const dir of candidateDirs) {
        try {
          const entries = await fs.readdir(dir);
          const found = entries.find((e) => e.replace(/\.[^.]+$/, '').toLowerCase() === targetStem);
          if (found) {
            const rel = path.relative(process.cwd(), path.join(dir, found)).replaceAll('\\', '/');
            if (!seen.has(rel)) {
              seen.add(rel);
              paths.push(rel);
            }
          }
        } catch {
          // ignore missing dirs
        }
      }
    }
  }

  return paths;
}

function toOutputPath(assetRelPath) {
  const insideAssets = assetRelPath.replace(/^src\/assets\//, '');
  const webpRel = insideAssets.replace(/\.[^.]+$/, '.webp');
  return path.join(OUTPUT_ROOT, webpRel);
}

async function prepare() {
  const imagePaths = await collectEventImagePaths();
  if (imagePaths.length === 0) {
    console.error('No event image paths found in lib/data/pastEventsData.ts');
    process.exit(1);
  }

  let inputBytes = 0;
  let outputBytes = 0;
  let count = 0;

  for (const rel of imagePaths) {
    const sourcePath = path.resolve(rel);
    const outPath = toOutputPath(rel);
    await fs.mkdir(path.dirname(outPath), { recursive: true });

    await sharp(sourcePath)
      .rotate()
      .resize({
        width: 1280,
        height: 1280,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({ quality: 78, effort: 5 })
      .toFile(outPath);

    inputBytes += (await fs.stat(sourcePath)).size;
    outputBytes += (await fs.stat(outPath)).size;
    count++;
  }

  console.log(
    JSON.stringify(
      {
        images: count,
        sourceMB: Number((inputBytes / 1024 / 1024).toFixed(2)),
        webpMB: Number((outputBytes / 1024 / 1024).toFixed(2)),
        reduction: `${(100 * (1 - outputBytes / inputBytes)).toFixed(1)}%`,
      },
      null,
      2
    )
  );
}

await prepare();
