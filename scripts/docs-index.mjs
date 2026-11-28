// Builds src/docs-index.json from a built copy of the Flaset site's /docs pages (every page's <article>), one entry per
// section. The server searches this file; it never fetches the docs.
// Run: node scripts/docs-index.mjs <site dist dir>
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dist = process.argv[2];
if (!dist) { console.error('usage: node scripts/docs-index.mjs <site dist dir>'); process.exit(1); }
const root = join(dist, 'docs');

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', mdash: '—', ndash: '–', hellip: '…', times: '×', rarr: '→' };
const text = (html) => html
  .replace(/<(script|style|svg|button|nav|figure)[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<br\s*\/?>/gi, ' ')
  .replace(/<\/(p|li|h[1-6]|td|th|tr|div|dd|dt)>/gi, '$& ')
  .replace(/<[^>]+>/g, '')
  .replace(/&(#x?[0-9a-f]+|[a-z0-9]+);/gi, (m, e) => (e[0] === '#' ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : ENT[e.toLowerCase()] ?? m))
  .replace(/\s+/g, ' ')
  .trim();

function pages(dir) {
  const out = [];
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) out.push(...pages(p));
    else if (n === 'index.html') out.push(p);
  }
  return out;
}

const entries = [];
// the Flash Agent credits page is about its pricing, not about Flash Deals: left out
const SKIP = /^\/docs\/agent\/credits\//;
for (const file of pages(root).sort()) {
  const html = readFileSync(file, 'utf8');
  const a = html.indexOf('<article'), b = html.indexOf('</article>');
  if (a < 0 || b < 0) continue;
  const art = html.slice(a, b);
  const path = `/docs/${relative(root, dirname(file)).split('\\').join('/')}${relative(root, dirname(file)) ? '/' : ''}`;
  if (SKIP.test(path)) continue;
  const title = text((/<h1[^>]*>([\s\S]*?)<\/h1>/i.exec(art) ?? [, ''])[1]) || path;
  // split at every h2/h3 with an id; the part before the first is the page's lead
  const re = /<h([23])[^>]*\sid="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/gi;
  let m, last = { anchor: '', heading: title, from: 0 };
  const cut = [];
  while ((m = re.exec(art))) {
    cut.push({ ...last, to: m.index });
    last = { anchor: m[2], heading: text(m[3]), from: re.lastIndex };
  }
  cut.push({ ...last, to: art.length });
  for (const c of cut) {
    const body = text(art.slice(c.from, c.to));
    if (body.length < 20) continue;
    entries.push({ page: title, heading: c.heading, url: `https://flaset.ai${path}${c.anchor ? `#${c.anchor}` : ''}`, text: body.slice(0, 4000) });
  }
}
const out = join(here, '../src/docs-index.json');
writeFileSync(out, JSON.stringify({ builtFrom: 'https://flaset.ai/docs/', builtAt: new Date().toISOString().slice(0, 10), entries }, null, 0));
console.log(`docs-index: ${entries.length} sections from ${new Set(entries.map((e) => e.page)).size} pages -> ${relative(process.cwd(), out)}`);
