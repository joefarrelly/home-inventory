import { cpSync, existsSync, rmSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const src = join(__dirname, '..', 'deploy', 'home-inventory');
const dest = '\\\\192.168.1.230\\addons\\home-inventory';

if (!existsSync(src)) {
  console.error('Deploy folder not found. Run npm run build:addon first.');
  process.exit(1);
}

console.log(`Copying to ${dest}...`);
if (existsSync(dest)) {
  rmSync(dest, { recursive: true });
}
cpSync(src, dest, { recursive: true });
console.log('Done! Rebuild the add-on in HA to apply changes.');
