// Run with `node scripts/prepare-committee-portraits.mjs` after updating original portraits.
// Originals stay untouched. The page imports these small, pre-sized WebP derivatives.
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve('src/assets/committee');
const outputRoot = path.resolve('public/images/committee');
let inputBytes = 0;
let outputBytes = 0;
let count = 0;

async function prepare(directory) {
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const source = path.join(directory, entry.name);
    if (entry.isDirectory()) { await prepare(source); continue; }
    if (!/\.(png|jpe?g|svg)$/i.test(entry.name)) continue;
    const output = path.join(outputRoot, path.relative(root, source).replace(/\.[^.]+$/, '.webp'));
    await fs.mkdir(path.dirname(output), { recursive: true });
    const metadata = await sharp(source).metadata();
    let portrait = sharp(source);
    // Older SVG exports use a wide artboard; the portrait is centred within it.
    if (metadata.format === 'svg' && metadata.width / metadata.height > 1.5) {
      const width = Math.round(metadata.height * 0.8);
      portrait = portrait.extract({ left: Math.floor((metadata.width - width) / 2), top: 0, width, height: metadata.height });
    }
    // Remove empty transparent artboard margins before adding consistent headroom.
    // Render first so trimming also applies after the SVG extraction above.
    const rendered = await portrait.png().toBuffer();
    portrait = sharp(rendered);
    if (metadata.hasAlpha) portrait = portrait.trim({ threshold: 15 });
    await portrait.resize(640, 760, { fit: 'contain', position: 'bottom', background: '#232421' })
      .extend({ top: 40, bottom: 0, left: 0, right: 0, background: '#232421' })
      .flatten({ background: '#232421' }).webp({ quality: 82, effort: 6 }).toFile(output);
    inputBytes += (await fs.stat(source)).size;
    outputBytes += (await fs.stat(output)).size;
    count++;
  }
}

await prepare(root);
console.log(JSON.stringify({ portraits: count, sourceBytes: inputBytes, webpBytes: outputBytes, reduction: `${(100 * (1 - outputBytes / inputBytes)).toFixed(1)}%` }, null, 2));
