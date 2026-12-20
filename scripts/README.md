# Committee portraits

Original photographs live in `src/assets/committee`. The committee data uses the
prepared WebP files in `public/images/committee` to avoid shipping large PNGs and
SVG artboards to visitors.

After adding or replacing a source portrait, run:

```sh
node scripts/prepare-committee-portraits.mjs
```

This uses Sharp (included by Next.js), leaves originals intact, centres the older
wide SVG artboards, trims transparent margins, and exports 640 × 800 portraits
with a solid background. Review the crop before committing the generated file.
Use its `/images/committee/...webp` path in the appropriate year data file.

The prepared images are committed; generation is not needed on each deployment.
Next Image provides responsive sizes and lazy loading. Only the first two faculty
portraits receive loading priority. No portrait processing runs in the browser.
