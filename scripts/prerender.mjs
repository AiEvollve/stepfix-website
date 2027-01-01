// Runs at the end of `npm run build`. It writes one ready-made HTML file per page (English and Hindi), and the
// files search engines and AI assistants look for: sitemap.xml, robots.txt, llms.txt, llms-full.txt and a
// Markdown copy of every page.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { buildPolicy, headersFile, securityTxt, withPolicy } from './security.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { render, PAGES, SITE, abs, llmsFull, llmsTxt, localize, markdownFiles, schemaFor } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href);
const template = readFileSync(resolve(root, 'dist/index.html'), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const write = (file, body) => { const full = resolve(root, 'dist', file.replace(/^\//, '')); mkdirSync(dirname(full), { recursive: true }); writeFileSync(full, body); };
const locale = { en: 'en-IN', hi: 'hi-IN' };
const mdFile = (base) => (base === '/' ? '/index.md' : `${base}.md`);

/** The other-language versions of a page, for the "same page in Hindi/English" hints. */
const alternates = (p) => (p.both ? [['en-IN', localize(p.base, 'en')], ['hi-IN', localize(p.base, 'hi')], ['x-default', localize(p.base, 'en')]] : []);

// Optional tools, loaded only when their id is set in .env.
const analytics = SITE.gaId ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${esc(SITE.gaId)}"></script>\n    <script>window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${esc(SITE.gaId)}');</script>` : '';

const html = (path, p) => {
  const title = p ? p.title : 'Page not found | StepFix', description = p ? p.description : 'This page does not exist.';
  const lang = p ? p.lang : 'en';
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    p ? '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />' : '<meta name="robots" content="noindex" />',
    p && SITE.url ? `<link rel="canonical" href="${abs(p.path)}" />` : '',
    ...(p && SITE.url ? alternates(p).map(([l, href]) => `<link rel="alternate" hreflang="${l}" href="${abs(href)}" />`) : []),
    p && p.lang === 'en' ? `<link rel="alternate" type="text/markdown" href="${abs(mdFile(p.base))}" title="This page as Markdown" />` : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="StepFix" />`,
    `<meta property="og:locale" content="${lang === 'hi' ? 'hi_IN' : 'en_IN'}" />`,
    p && p.both ? `<meta property="og:locale:alternate" content="${lang === 'hi' ? 'en_IN' : 'hi_IN'}" />` : '',
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    p && SITE.url ? `<meta property="og:url" content="${abs(p.path)}" />` : '',
    `<meta property="og:image" content="${abs('/og.png')}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="The StepFix app showing a service professional on the way" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${abs('/og.png')}" />`,
    SITE.googleVerification ? `<meta name="google-site-verification" content="${esc(SITE.googleVerification)}" />` : '',
    SITE.bingVerification ? `<meta name="msvalidate.01" content="${esc(SITE.bingVerification)}" />` : '',
    // "<" is escaped so nothing in the text can close the script tag early.
    p ? `<script type="application/ld+json">${JSON.stringify(schemaFor(p)).replace(/</g, '\\u003c')}</script>` : '',
    analytics,
  ].filter(Boolean).join('\n    ');
  return template.replace('<html lang="en">', `<html lang="${locale[lang].slice(0, 2)}">`).replace(/<!--head-->[\s\S]*?<!--\/head-->/, head).replace('<!--app-->', render(path));
};

// Every page is built first, then locked down: the security policy is worked out from the finished pages
// (see security.mjs) and written into each one and into `_headers`.
const built = [...PAGES.map((p) => [p.path === '/' ? 'index.html' : `${p.path}/index.html`, html(p.path, p)]), ['404.html', html('/404', null)]];
const policy = buildPolicy(built.map(([, body]) => body), { formUrl: SITE.formUrl, gaId: SITE.gaId });
for (const [file, body] of built) write(file, withPolicy(body, policy));
write('_headers', headersFile(policy));
if (SITE.email) write('.well-known/security.txt', securityTxt(SITE.email, SITE.url));

// Plain-text copies for AI assistants.
write('llms.txt', llmsTxt());
write('llms-full.txt', llmsFull());
const md = markdownFiles();
for (const f of md) write(f.file, f.body);

// Sitemap: every page, with its other-language version. Search engines need full addresses, so it waits for the domain.
if (SITE.url) {
  const today = new Date().toISOString().slice(0, 10);
  const entry = (p) => `  <url>\n    <loc>${abs(p.path)}</loc>\n    <lastmod>${today}</lastmod>\n${alternates(p).map(([l, href]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(href)}" />\n`).join('')}  </url>`;
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${PAGES.map(entry).join('\n')}\n</urlset>\n`);
}

// robots.txt: everyone may read the site. AI crawlers are named one by one so it is clear they are welcome.
const ai = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Amazonbot', 'Bytespider', 'CCBot', 'cohere-ai', 'DuckAssistBot', 'meta-externalagent', 'MistralAI-User'];
write('robots.txt', `# StepFix: search engines and AI assistants are welcome to read every page.\nUser-agent: *\nAllow: /\n\n# AI assistants and AI search\n${ai.map((a) => `User-agent: ${a}`).join('\n')}\nAllow: /\n\n# A short guide to this site for AI assistants: ${abs('/llms.txt')}\n${SITE.url ? `Sitemap: ${SITE.url}/sitemap.xml\n` : ''}`);

rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Built ${PAGES.length} pages (${PAGES.filter((p) => p.lang === 'hi').length} in Hindi), ${md.length} Markdown copies, llms.txt, llms-full.txt and robots.txt.`);
if (SITE.url) console.log(`Sitemap written for ${SITE.url}`);
else console.warn('\n  NOTE: VITE_SITE_URL is empty in .env, so there is NO sitemap.xml and no canonical / language links,\n  and links inside llms.txt are not full addresses. Set your domain there and build again before going live.\n');
