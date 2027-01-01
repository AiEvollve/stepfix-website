// The site's browser-side protection, worked out at build time.
//
// It produces two things from the finished pages:
//   1. a Content-Security-Policy: the browser runs only this site's own scripts (plus the few inline ones whose
//      exact text is fingerprinted here), so code injected by anyone else does not run;
//   2. a `_headers` file with that policy and the other security headers. Cloudflare Pages and Netlify read this
//      file on their own; `npm run preview` reads it too, so what you test locally is what goes live.
// The policy is also written into every page as a <meta> tag, so it still applies on a host that ignores `_headers`.
import { createHash } from 'node:crypto';

const INLINE = /<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/g;
const origin = (url) => { try { const u = new URL(url); return u.protocol === 'https:' ? u.origin : ''; } catch { return ''; } };

/** Build the policy for a set of finished pages. `formUrl` and `gaId` come from .env and may be empty. */
export function buildPolicy(pages, { formUrl = '', gaId = '' } = {}) {
  const hashes = new Set();
  for (const html of pages) for (const m of html.matchAll(INLINE)) hashes.add(`'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`);
  const ga = gaId ? ['https://*.googletagmanager.com', 'https://*.google-analytics.com', 'https://*.analytics.google.com'] : [];
  const form = origin(formUrl);
  const rules = [
    ["default-src", "'self'"],
    ["script-src", "'self'", ...hashes, ...(gaId ? ['https://*.googletagmanager.com'] : [])],
    ["style-src", "'self'", "'unsafe-inline'"], // pages carry style="" attributes; styles cannot run code
    ["img-src", "'self'", 'data:', ...ga],
    ["font-src", "'self'"],
    ["media-src", "'self'"],
    ["connect-src", "'self'", ...(form ? [form] : []), ...ga],
    ["form-action", "'self'"],
    ["base-uri", "'self'"],
    ["object-src", "'none'"],
    ["frame-src", "'none'"],
    ["worker-src", "'self'"],
    ["manifest-src", "'self'"],
    ["upgrade-insecure-requests"],
  ];
  const join = (list) => list.map((r) => r.join(' ')).join('; ');
  // frame-ancestors only works as a real header, so it is left out of the <meta> copy.
  return { meta: join(rules), header: join([...rules, ["frame-ancestors", "'none'"]]) };
}

/** Put the policy into a page, straight after the charset line so it is in force before anything else loads. */
export const withPolicy = (html, policy) =>
  html.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${policy.meta.replace(/"/g, '&quot;')}" />`);

/** The `_headers` file. */
export function headersFile(policy) {
  const all = [
    ['Content-Security-Policy', policy.header],
    ['Strict-Transport-Security', 'max-age=63072000; includeSubDomains'], // always HTTPS, for two years
    ['X-Content-Type-Options', 'nosniff'],
    ['X-Frame-Options', 'DENY'], // nobody can show this site inside their own page (clickjacking)
    ['Referrer-Policy', 'strict-origin-when-cross-origin'],
    ['Permissions-Policy', 'accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=(), browsing-topics=()'],
    ['Cross-Origin-Opener-Policy', 'same-origin'],
    ['Cross-Origin-Resource-Policy', 'same-site'],
    ['X-Permitted-Cross-Domain-Policies', 'none'],
  ];
  return `# Written by scripts/security.mjs on every build. Do not edit by hand.\n/*\n${all.map(([k, v]) => `  ${k}: ${v}`).join('\n')}\n\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n`;
}

/** Read a `_headers` file back: [{ prefix, headers }] in file order. Used by the local preview server. */
export function readHeaders(text) {
  const blocks = [];
  for (const line of text.split('\n')) {
    if (!line.trim() || line.startsWith('#')) continue;
    if (!/^\s/.test(line)) blocks.push({ prefix: line.trim().replace(/\*$/, ''), headers: {} });
    else if (blocks.length) { const i = line.indexOf(':'); blocks[blocks.length - 1].headers[line.slice(0, i).trim()] = line.slice(i + 1).trim(); }
  }
  return blocks;
}

/** /.well-known/security.txt: where a researcher who finds a problem should write. */
export function securityTxt(email, siteUrl) {
  const expires = new Date(Date.now() + 330 * 864e5).toISOString().slice(0, 10);
  return `Contact: mailto:${email}\nExpires: ${expires}T00:00:00.000Z\nPreferred-Languages: en, hi\n${siteUrl ? `Canonical: ${siteUrl}/.well-known/security.txt\n` : ''}`;
}
