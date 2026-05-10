import sharp from 'sharp';
import { readFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const svg = readFileSync(join(__dirname, '..', 'public', 'icon.svg'));
const resDir = join(__dirname, '..', 'android', 'app', 'src', 'main', 'res');

const sizes = [
  { dir: 'mipmap-mdpi',    size: 48 },
  { dir: 'mipmap-hdpi',    size: 72 },
  { dir: 'mipmap-xhdpi',   size: 96 },
  { dir: 'mipmap-xxhdpi',  size: 144 },
  { dir: 'mipmap-xxxhdpi', size: 192 },
];

for (const { dir, size } of sizes) {
  const outDir = join(resDir, dir);
  mkdirSync(outDir, { recursive: true });

  await sharp(svg).resize(size, size).png().toFile(join(outDir, 'ic_launcher.png'));
  await sharp(svg).resize(size, size).png().toFile(join(outDir, 'ic_launcher_round.png'));

  // Adaptive icon foreground is 108dp — scale proportionally
  const fgSize = Math.round(size * (108 / 48));
  await sharp(svg).resize(fgSize, fgSize).png().toFile(join(outDir, 'ic_launcher_foreground.png'));

  console.log(`✓ ${dir} (${size}px, fg ${fgSize}px)`);
}

console.log('Done!');
