const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');
const IMAGE_DIRS = [
  'images/Dp',
  'images/sample',
  'images/posters',
  'images/clinic',
  'images/desgin',
  'images/logo/dark_theme',
  'images/logo/light_theme',
];

const SIZES = {
  'images/Dp/bigscreen.jpeg': { width: 1920 },
  'images/Dp/laptop.jpg': { width: 1200 },
};

async function compress() {
  for (const dir of IMAGE_DIRS) {
    const fullDir = path.join(PUBLIC_DIR, dir);
    if (!fs.existsSync(fullDir)) continue;

    const files = fs.readdirSync(fullDir).filter(f =>
      /\.(jpg|jpeg|png)$/i.test(f)
    );

    for (const file of files) {
      const inputPath = path.join(fullDir, file);
      const relPath = path.join(dir, file).replace(/\\/g, '/');
      const parsed = path.parse(file);
      const webpPath = path.join(fullDir, `${parsed.name}.webp`);
      const avifPath = path.join(fullDir, `${parsed.name}.avif`);

      const opts = SIZES[relPath] || {};
      const img = sharp(inputPath);
      const meta = await img.metadata();

      let resizeWidth = opts.width;
      if (!resizeWidth && meta.width > 1920) {
        resizeWidth = 1920;
      }

      const pipeline = resizeWidth
        ? img.resize({ width: resizeWidth, withoutEnlargement: true })
        : img;

      // WebP
      if (!fs.existsSync(webpPath)) {
        await pipeline
          .clone()
          .webp({ quality: 75, effort: 4 })
          .toFile(webpPath);
        const webpSize = fs.statSync(webpPath).size;
        console.log(`✓ WebP  ${relPath} => ${parsed.name}.webp (${(webpSize / 1024).toFixed(1)} KB)`);
      }

      // AVIF
      if (!fs.existsSync(avifPath)) {
        await pipeline
          .clone()
          .avif({ quality: 60, effort: 4 })
          .toFile(avifPath);
        const avifSize = fs.statSync(avifPath).size;
        console.log(`✓ AVIF  ${relPath} => ${parsed.name}.avif (${(avifSize / 1024).toFixed(1)} KB)`);
      }

      // Compress original if it's JPEG > 1MB or PNG > 500KB
      const isLarge = (meta.format === 'jpeg' && meta.size > 1_000_000) ||
                      (meta.format === 'png' && meta.size > 500_000);
      if (isLarge) {
        const tempPath = path.join(fullDir, `_temp${parsed.ext}`);
        await pipeline
          .clone()
          .toFormat(meta.format, meta.format === 'jpeg' ? { quality: 80, mozjpeg: true } : { quality: 80, palette: true })
          .toFile(tempPath);
        fs.copyFileSync(tempPath, inputPath);
        fs.unlinkSync(tempPath);
        const newSize = fs.statSync(inputPath).size;
        console.log(`✓ Compressed original ${relPath} (${(meta.size / 1024).toFixed(0)} KB → ${(newSize / 1024).toFixed(0)} KB)`);
      }
    }
  }
  console.log('\nDone!');
}

compress().catch(console.error);
