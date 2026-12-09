import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '..', 'dist');

function walkFiles(dir, baseDir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, baseDir));
    } else {
      const rel = path.relative(baseDir, full).replace(/\\/g, '/');
      if (rel !== 'sw.js' && rel !== 'offline-manifest.json') {
        results.push('./' + rel);
      }
    }
  }
  return results;
}

if (!fs.existsSync(distDir)) {
  console.error('dist/ not found!');
  process.exit(1);
}

const version = String(Date.now());
const assets = ['./', ...walkFiles(distDir, distDir)];

fs.writeFileSync(
  path.join(distDir, 'offline-manifest.json'),
  JSON.stringify({ version, count: assets.length, assets }, null, 2),
  'utf-8'
);

const swPath = path.join(distDir, 'sw.js');
if (fs.existsSync(swPath)) {
  let sw = fs.readFileSync(swPath, 'utf-8');
  sw = sw.replace(/__CACHE_VERSION__/g, version);
  sw = sw.replace('__PRECACHE_ASSETS__', JSON.stringify(assets));
  fs.writeFileSync(swPath, sw, 'utf-8');
}

console.log(`[PWA Offline] Generated offline-manifest.json & sw.js with ${assets.length} assets (v${version})`);
