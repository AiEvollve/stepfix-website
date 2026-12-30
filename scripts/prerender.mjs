// Runs at the end of `npm run build`: writes one ready-made HTML file per page, plus sitemap.xml and robots.txt.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { render, ROUTES, SITE, metaFor } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href);
const template = readFileSync(resolve(root, 'dist/index.html'), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const page = (path, status404) => {
  const m = metaFor(path);
  const url = SITE.url ? SITE.url + (path === '/' ? '/' : path) : '';
  const head = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    status404 ? '<meta name="robots" content="noindex" />' : '',
    url && !status404 ? `<link rel="canonical" href="${url}" />` : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="StepFix" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    url ? `<meta property="og:url" content="${url}" />` : '',
    SITE.url ? `<meta property="og:image" content="${SITE.url}/og.png" />` : '',
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].filter(Boolean).join('\n    ');
  return template.replace(/<!--head-->[\s\S]*?<!--\/head-->/, head).replace('<!--app-->', render(path));
};

for (const r of ROUTES) {
  const file = r.path === '/' ? 'dist/index.html' : `dist${r.path}/index.html`;
  mkdirSync(dirname(resolve(root, file)), { recursive: true });
  writeFileSync(resolve(root, file), page(r.path));
}
writeFileSync(resolve(root, 'dist/404.html'), page('/404', true));

if (SITE.url) {
  writeFileSync(resolve(root, 'dist/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${ROUTES.map((r) => `  <url><loc>${SITE.url}${r.path === '/' ? '/' : r.path}</loc></url>`).join('\n')}\n</urlset>\n`);
}
writeFileSync(resolve(root, 'dist/robots.txt'), `User-agent: *\nAllow: /\n${SITE.url ? `Sitemap: ${SITE.url}/sitemap.xml\n` : ''}`);
rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Prerendered ${ROUTES.length} pages${SITE.url ? ' and the sitemap' : ' (no sitemap: VITE_SITE_URL is empty)'}.`);
