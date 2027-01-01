// `npm run preview`: serves the built site from dist/ the way a real static host does
// (a folder's index.html for /partner, and 404.html for anything that does not exist).
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readHeaders } from './security.mjs';

const dist = resolve(dirname(fileURLToPath(import.meta.url)), '../dist');
const port = Number(process.env.PORT || 5180);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.md': 'text/markdown; charset=utf-8', '.webp': 'image/webp', '.mp4': 'video/mp4' };
const isFile = (p) => existsSync(p) && statSync(p).isFile();

if (!existsSync(join(dist, 'index.html'))) { console.error('Nothing to serve yet. Run "npm run build" first.'); process.exit(1); }
// The same security headers the live host sends, read from the `_headers` file the build wrote.
const rules = existsSync(join(dist, '_headers')) ? readHeaders(readFileSync(join(dist, '_headers'), 'utf8')) : [];
createServer((req, res) => {
  let path;
  try { path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, ''); }
  catch { res.writeHead(400).end(); return; } // a broken address must not stop the server
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, { allow: 'GET, HEAD' }).end(); return; }
  let file = join(dist, path);
  if (!file.startsWith(dist)) { res.writeHead(403).end(); return; }
  let status = 200;
  if (path === '/_headers' || !isFile(file)) file = join(dist, path, 'index.html');
  if (path === '/_headers' || !isFile(file)) { file = join(dist, '404.html'); status = 404; }
  const extra = Object.assign({}, ...rules.filter((r) => path.startsWith(r.prefix)).map((r) => r.headers));
  delete extra['Strict-Transport-Security']; // HTTPS-only is for the live site, not for http://localhost
  res.writeHead(status, { 'content-type': types[extname(file)] || 'application/octet-stream', ...extra });
  if (req.method === 'HEAD') { res.end(); return; }
  createReadStream(file).pipe(res);
}).listen(port, () => console.log(`StepFix website: http://localhost:${port}`));
