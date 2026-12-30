// `npm run preview`: serves the built site from dist/ the way a real static host does
// (a folder's index.html for /partner, and 404.html for anything that does not exist).
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = resolve(dirname(fileURLToPath(import.meta.url)), '../dist');
const port = Number(process.env.PORT || 5180);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.md': 'text/markdown; charset=utf-8', '.webp': 'image/webp' };
const isFile = (p) => existsSync(p) && statSync(p).isFile();

if (!existsSync(join(dist, 'index.html'))) { console.error('Nothing to serve yet. Run "npm run build" first.'); process.exit(1); }
createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  let file = join(dist, path);
  if (!file.startsWith(dist)) { res.writeHead(403).end(); return; }
  let status = 200;
  if (!isFile(file)) file = join(dist, path, 'index.html');
  if (!isFile(file)) { file = join(dist, '404.html'); status = 404; }
  res.writeHead(status, { 'content-type': types[extname(file)] || 'application/octet-stream' });
  createReadStream(file).pipe(res);
}).listen(port, () => console.log(`StepFix website: http://localhost:${port}`));
