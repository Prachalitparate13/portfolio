// CI gate: every local file and #anchor the page points to must exist.
const fs = require('fs');
const assert = require('assert');
const html = fs.readFileSync('public/index.html', 'utf8');
for (const [, ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
  if (/^(https?:|mailto:|data:)/.test(ref)) continue;
  if (ref.startsWith('#')) assert(html.includes(`id="${ref.slice(1)}"`), `missing anchor ${ref}`);
  else assert(fs.existsSync(`public/${ref}`), `missing file ${ref}`);
}
console.log('site OK');
