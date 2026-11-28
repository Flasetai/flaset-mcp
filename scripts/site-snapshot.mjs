// Takes the flaset.ai site's own stylesheet, header and footer, as built, into src/landing-site.ts, so the /mcp page
// carries the same bar and footer as every other page. Run it again when the site's bar or footer changes:
//   node scripts/site-snapshot.mjs
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const ORIGIN = 'https://flaset.ai';
const get = async (path) => {
  const r = await fetch(ORIGIN + path);
  if (!r.ok) throw new Error(`${path}: ${r.status}`);
  return r.text();
};
const html = await get('/');
const cssPath = /<link rel="stylesheet" href="(\/assets\/base\.[^"]+\.css)">/.exec(html)?.[1];
if (!cssPath) throw new Error('the base stylesheet was not found');
const css = (await get(cssPath)).replaceAll('url(/assets/', `url(${ORIGIN}/assets/`).trim();
const cut = (name, re) => {
  const m = re.exec(html);
  if (!m) throw new Error(`${name} was not found`);
  return m[0].replace(/href="\/(?!\/)/g, `href="${ORIGIN}/`);
};
const parts = {
  SITE_BASE_CSS: css,
  SITE_SPRITE: cut('the logo sprite', /<svg class="sprite"[\s\S]*?<\/svg>/),
  SITE_HEADER: cut('the header', /<header class="site-header"[\s\S]*?<\/header>/),
  SITE_FOOTER: cut('the footer', /<footer class="site-footer"[\s\S]*?<\/footer>/),
};
const out = `// The flaset.ai site's own stylesheet, header and footer, as built (${cssPath.split('/').pop()}). Written by scripts/site-snapshot.mjs.\n${Object.entries(parts).map(([k, v]) => `export const ${k} = ${JSON.stringify(v)};`).join('\n')}\n`;
writeFileSync(join(dirname(fileURLToPath(import.meta.url)), '../src/landing-site.ts'), out);
console.log(Object.entries(parts).map(([k, v]) => `${k} ${v.length}`).join(', '));
