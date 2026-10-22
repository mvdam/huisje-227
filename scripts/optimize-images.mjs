// Optional authoring utility: ImageMagick 7 is required. Originals are untouched.
// Commit the generated WebP files and manifest; normal builds need no image tools.
import { readdir, mkdir, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
const files = [
  "images/branding/logo.png",
  ...(await readdir('public/images')).filter(file => /\.(jpe?g)$/i.test(file)).map(file => `images/${file}`),
  ...(await readdir('public/images/slider')).filter(file => /\.(jpe?g|png|webp|avif)$/i.test(file)).map(file => `images/slider/${file}`),
];
await mkdir('public/images/optimized', { recursive: true });
const manifest = {};
for (const file of files) {
  const [width, height] = execFileSync('magick', [`public/${file}`, '-auto-orient', '-format', '%w %h', 'info:'], { encoding: 'utf8' }).trim().split(' ').map(Number);
  const variants = [];
  for (const size of [...new Set([Math.min(480, width), Math.min(960, width), Math.min(1600, width)])]) {
    const path = `images/optimized/${file.replaceAll('/', '-').replace(/\.[^.]+$/, '')}-${size}.webp`;
    execFileSync('magick', [`public/${file}`, '-auto-orient', '-resize', `${size}>`, '-quality', '78', `public/${path}`]);
    variants.push({ width: size, path });
  }
  manifest[file] = { width, height, variants };
}
await writeFile('src/data/image-variants.json', `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Generated responsive WebP variants for ${files.length} images.`);
