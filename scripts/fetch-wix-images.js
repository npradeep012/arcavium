/**
 * One-time migration: downloads every image listed in scripts/wix-images.json
 * from the Wix CDN into public/, resized for the web, so the site never
 * calls Wix at runtime.
 *
 *   node scripts/fetch-wix-images.js          (skips files that already exist)
 *   node scripts/fetch-wix-images.js --force  (re-downloads everything)
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PUBLIC = path.join(ROOT, 'public');
const map = require('./wix-images.json');
const force = process.argv.includes('--force');

// Small icons/logos stay small; photos and backgrounds are capped at 1920px.
function sizeFor(local) {
  if (local.startsWith('images/icons/')) return 96;
  if (local.startsWith('images/brand/logo')) return 600;
  if (local.includes('/cards/') || /products\/[^/]+\/(?!banner)/.test(local)) return 1200;
  return 1920;
}

function urlFor(id, local) {
  const ext = path.extname(local).slice(1); // jpg | png — Wix converts to this
  const s = sizeFor(local);
  const q = ext === 'jpg' ? ',q_85' : '';
  return `https://static.wixstatic.com/media/${id}/v1/fit/w_${s},h_${s}${q}/${path.basename(local)}`;
}

async function main() {
  const entries = Object.entries(map).filter(([k]) => !k.startsWith('_'));
  let ok = 0, skipped = 0, failed = 0;
  const queue = [...entries];
  async function worker() {
    while (queue.length) {
      const [local, id] = queue.shift();
      const dest = path.join(PUBLIC, local);
      if (!force && fs.existsSync(dest)) { skipped++; continue; }
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      try {
        const res = await fetch(urlFor(id, local));
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
        ok++;
        console.log('saved', local);
      } catch (e) {
        failed++;
        console.error('FAILED', local, e.message);
      }
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker));
  console.log(`\nDone: ${ok} downloaded, ${skipped} skipped, ${failed} failed.`);
  if (failed) process.exitCode = 1;
}

main();
