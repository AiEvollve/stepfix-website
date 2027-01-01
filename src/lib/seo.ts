/**
 * Everything search engines and AI assistants read that people do not see: the list of pages, their titles
 * and descriptions, structured data, and the plain-text versions (llms.txt and one Markdown file per page).
 * All of it is built from the same words the pages show, so the two can never disagree.
 */
import { COPY, type Copy, type Lang } from './copy';
import { LEGAL } from './legal';
import { LANGUAGES, SERVICES, SITE, lowestVisit, rupee, type ServiceId } from './site';

export interface Page {
  /** The address of the page, e.g. "/hi/services/plumber". */
  path: string;
  /** The same page without the language part, e.g. "/services/plumber". */
  base: string;
  lang: Lang;
  kind: 'home' | 'partner' | 'about' | 'support' | 'service' | 'legal';
  service?: ServiceId;
  legal?: keyof typeof LEGAL;
  title: string;
  description: string;
  /** True when the page exists in both languages. Legal pages are English only. */
  both: boolean;
}

/** "/partner" + "hi" = "/hi/partner". Legal pages have no Hindi version, so they keep their address. */
const ENGLISH_ONLY = ['/terms', '/privacy', '/delete-account'];
export const localize = (base: string, lang: Lang) => {
  const [path, hash = ''] = base.split('#');
  const tail = hash ? `#${hash}` : '';
  if (lang === 'en' || ENGLISH_ONLY.includes(path)) return path + tail;
  return (path === '/' ? '/hi' : `/hi${path}`) + tail;
};
export const langOf = (pathname: string): Lang => (/^\/hi(\/|$)/.test(pathname) ? 'hi' : 'en');
export const baseOf = (pathname: string) => (pathname.replace(/^\/hi(?=\/|$)/, '').replace(/\/+$/, '') || '/');
export const servicePath = (id: ServiceId) => `/services/${SERVICES.find((s) => s.id === id)!.slug}`;

const build = (): Page[] => {
  const pages: Page[] = [];
  for (const lang of ['en', 'hi'] as Lang[]) {
    const m = COPY[lang].meta;
    const add = (base: string, kind: Page['kind'], meta: { title: string; description: string }, extra: Partial<Page> = {}) => pages.push({ path: localize(base, lang), base, lang, kind, both: true, ...meta, ...extra });
    add('/', 'home', m.home);
    for (const s of SERVICES) add(servicePath(s.id), 'service', m.service[s.id], { service: s.id });
    add('/partner', 'partner', m.partner);
    add('/about', 'about', m.about);
    add('/support', 'support', m.support);
  }
  const legal: [string, keyof typeof LEGAL, string][] = [
    ['/terms', 'terms', 'The terms for using the StepFix apps and website.'],
    ['/privacy', 'privacy', 'What information StepFix collects, how it is used and the choices you have.'],
    ['/delete-account', 'delete', 'How to delete your StepFix account and what happens to your information.'],
  ];
  for (const [base, key, description] of legal) pages.push({ path: base, base, lang: 'en', kind: 'legal', legal: key, both: false, title: `${LEGAL[key].title} | StepFix`, description });
  return pages;
};
export const PAGES = build();
export const pageFor = (pathname: string) => PAGES.find((p) => p.path === (pathname.replace(/\/+$/, '') || '/'));
export const metaFor = (pathname: string) => pageFor(pathname) ?? { title: 'Page not found | StepFix', description: 'This page does not exist.' };

/** Full address when the site's domain is known, otherwise just the path. */
export const abs = (path: string) => (SITE.url ? SITE.url + (path === '/' ? '/' : path) : path);

// ---------------------------------------------------------------------------
// Structured data (schema.org), read by Google and by AI assistants.
// Only facts the pages show are included: no ratings or review counts are claimed.
// ---------------------------------------------------------------------------
type Json = Record<string, unknown>;
const ORG_ID = `${abs('/')}#organization`;
const area = () => (SITE.cities.length ? SITE.cities.map((name) => ({ '@type': 'City', name })) : { '@type': 'Country', name: 'India' });

const organization = (): Json => ({
  '@type': 'Organization', '@id': ORG_ID, name: SITE.name, ...(SITE.company !== SITE.name ? { legalName: SITE.company } : {}),
  url: abs('/'), logo: abs('/logo.png'), image: abs('/og.png'),
  description: COPY.en.meta.home.description, areaServed: area(), knowsLanguage: ['en', 'hi', 'mr', 'gu', 'pa', 'bn', 'ta', 'te', 'kn', 'ml', 'or', 'as'],
  ...(SITE.social.length ? { sameAs: SITE.social } : {}),
  ...(SITE.address ? { address: { '@type': 'PostalAddress', streetAddress: SITE.address, addressCountry: 'IN' } } : {}),
  ...(SITE.phone || SITE.email ? { contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', ...(SITE.phone ? { telephone: SITE.phone } : {}), ...(SITE.email ? { email: SITE.email } : {}), areaServed: 'IN', availableLanguage: ['English', 'Hindi'] } } : {}),
});
const website = (): Json => ({ '@type': 'WebSite', '@id': `${abs('/')}#website`, name: SITE.name, url: abs('/'), inLanguage: ['en-IN', 'hi-IN'], publisher: { '@id': ORG_ID } });
const faq = (items: { q: string; a: string }[]): Json => ({ '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
const crumbs = (trail: [string, string][]): Json => ({ '@type': 'BreadcrumbList', itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })) });
const service = (id: ServiceId, t: Copy, lang: Lang): Json => {
  const s = SERVICES.find((x) => x.id === id)!, c = t.services.items[id];
  return {
    '@type': 'Service', '@id': `${abs(localize(servicePath(id), lang))}#service`, name: c.name, serviceType: c.name, description: t.servicePage.items[id].about,
    url: abs(localize(servicePath(id), lang)), image: abs(`/photos/${id === 'car_mechanic' ? 'car' : id === 'washroom_cleaner' ? 'cleaner' : id}.jpg`),
    provider: { '@id': ORG_ID }, areaServed: area(), inLanguage: lang === 'hi' ? 'hi-IN' : 'en-IN',
    offers: { '@type': 'Offer', name: t.servicePage.visit, price: s.visit, priceCurrency: 'INR', availability: 'https://schema.org/InStock', url: abs(localize(servicePath(id), lang)) },
    hasOfferCatalog: { '@type': 'OfferCatalog', name: t.servicePage.includes, itemListElement: c.jobs.map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })) },
  };
};
const apps = (): Json[] => {
  const out: Json[] = [];
  const one = (name: string, os: string, url: string) => { if (url) out.push({ '@type': 'MobileApplication', name, operatingSystem: os, applicationCategory: 'LifestyleApplication', installUrl: url, offers: { '@type': 'Offer', price: 0, priceCurrency: 'INR' }, publisher: { '@id': ORG_ID } }); };
  one('StepFix', 'Android', SITE.apps.user.android); one('StepFix', 'iOS', SITE.apps.user.ios);
  one('StepFix Partner', 'Android', SITE.apps.partner.android); one('StepFix Partner', 'iOS', SITE.apps.partner.ios);
  return out;
};

export function schemaFor(page: Page): Json {
  const t = COPY[page.lang], home = localize('/', page.lang);
  const webpage: Json = { '@type': page.kind === 'about' ? 'AboutPage' : page.kind === 'support' ? 'ContactPage' : 'WebPage', '@id': `${abs(page.path)}#webpage`, url: abs(page.path), name: page.title, description: page.description, inLanguage: page.lang === 'hi' ? 'hi-IN' : 'en-IN', isPartOf: { '@id': `${abs('/')}#website` }, about: { '@id': ORG_ID }, primaryImageOfPage: abs('/og.png') };
  const graph: Json[] = [organization(), website(), webpage];
  if (page.kind === 'home') {
    graph.push(faq(t.faq.items), ...SERVICES.map((s) => service(s.id, t, page.lang)), ...apps());
    graph.push({ '@type': 'HowTo', name: t.how.title, step: t.how.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.t, text: s.d })) });
  }
  if (page.kind === 'service' && page.service) {
    graph.push(service(page.service, t, page.lang), faq([...t.servicePage.items[page.service].faq, ...t.faq.items.slice(0, 3)]));
    graph.push(crumbs([[t.servicePage.home, home], [t.servicePage.services, `${home}#services`], [t.services.items[page.service].name, page.path]]));
  }
  if (page.kind === 'partner') graph.push(faq(t.partner.faq), crumbs([[t.servicePage.home, home], [t.nav.partner, page.path]]), ...apps().filter((a) => a.name === 'StepFix Partner'));
  if (page.kind === 'support') graph.push(faq([...t.faq.items, ...t.partner.faq]), crumbs([[t.servicePage.home, home], [t.nav.support, page.path]]));
  if (page.kind === 'about') graph.push(crumbs([[t.servicePage.home, home], [t.nav.about, page.path]]));
  return { '@context': 'https://schema.org', '@graph': graph };
}

// ---------------------------------------------------------------------------
// Plain-text versions for AI assistants: /llms.txt, /llms-full.txt and one .md file per English page.
// ---------------------------------------------------------------------------
const t = COPY.en;
const keep = 100 - SITE.commissionPct;
const list = (items: string[]) => items.map((i) => `- ${i}`).join('\n');
const qa = (items: { q: string; a: string }[]) => items.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n');
const mdPath = (base: string) => (base === '/' ? '/index.md' : `${base}.md`);

const facts = () => list([
  `**What it is:** an on-demand home-services marketplace in India that connects customers with independent, identity-verified service professionals.`,
  `**Services:** ${SERVICES.map((s) => `${t.services.items[s.id].name} (visit charge ${rupee(s.visit)})`).join(', ')}.`,
  `**Pricing:** one fixed visit charge per service, from ${rupee(lowestVisit)}, shown before booking. Parts and labour are quoted after inspection and work starts only after the customer approves the quote. Declining the quote costs only the visit charge.`,
  `**Payment:** after the work is done, by UPI, card, wallet or cash.`,
  `**Safety:** every professional sends a government ID and a selfie, and the StepFix team checks them by hand before the first job. Work starts only after a 4-digit start code shown in the customer's app. Chat and calls happen inside the app; phone numbers are not shared.`,
  `**Tracking:** the customer sees the professional's name, photo and rating, and follows them on a live map.`,
  `**Languages:** ${LANGUAGES.length} Indian languages (${LANGUAGES.join(', ')}).`,
  `**Where:** ${SITE.cities.length ? SITE.cities.join(', ') : 'opening area by area in India; the app shows whether professionals are available nearby'}.`,
  `**Apps:** StepFix (for customers) and StepFix Partner (for service professionals), on Android and iPhone.`,
  `**For professionals:** joining is free, partners choose their own hours and keep ${keep}% of every bill (the StepFix platform fee is ${SITE.commissionPct}%).`,
]);

const serviceMd = (id: ServiceId) => {
  const s = SERVICES.find((x) => x.id === id)!, c = t.services.items[id], p = t.servicePage.items[id];
  return `# ${p.h1}\n\n${p.about}\n\n- **${t.servicePage.visit}:** ${rupee(s.visit)}\n- **${t.servicePage.time}:** about ${s.minutes} minutes\n- **${t.servicePage.estimate}:** ${rupee(s.costMin)} to ${rupee(s.costMax)} (${t.servicePage.estimateNote})\n\n## ${t.servicePage.includes}\n\n${list(c.jobs)}\n\n## ${t.servicePage.priceTitle}\n\n${t.servicePage.price.map((x, i) => `${i + 1}. ${x}`).join('\n')}\n\n## Questions\n\n${qa(p.faq)}`;
};

export function markdownFor(page: Page): string {
  const head = `> Source: ${abs(page.path)}\n\n`;
  if (page.kind === 'home') return `${head}# StepFix\n\n${t.hero.body}\n\n## At a glance\n\n${facts()}\n\n## ${t.services.title}\n\n${t.services.body}\n\n${SERVICES.map((s) => `### ${t.services.items[s.id].name}: visit charge ${rupee(s.visit)}\n\n${t.services.items[s.id].line}\n\n${list(t.services.items[s.id].jobs)}\n\nMore: ${abs(servicePath(s.id))}`).join('\n\n')}\n\n## ${t.how.title}\n\n${t.how.steps.map((s, i) => `${i + 1}. **${s.t}.** ${s.d}`).join('\n')}\n\n## ${t.features.title}\n\n${t.features.items.map((f) => `- **${f.t}.** ${f.d}`).join('\n')}\n\n## ${t.safety.title}\n\n${t.safety.body}\n\n${list(t.safety.points)}\n\n## Questions\n\n${qa(t.faq.items)}\n`;
  if (page.kind === 'service' && page.service) return `${head}${serviceMd(page.service)}\n\n${qa(t.faq.items.slice(0, 3))}\n`;
  if (page.kind === 'partner') { const p = t.partner; return `${head}# ${p.title.join(' ')}\n\n${p.body}\n\n## ${p.benefits.title}\n\n${p.benefits.items.map((b) => `- **${b.t}.** ${b.d}`).join('\n')}\n\n## ${p.steps.title}\n\n${p.steps.items.map((s, i) => `${i + 1}. **${s.t}.** ${s.d}`).join('\n')}\n\n## ${p.need.title}\n\n${list(p.need.items)}\n\n## Questions\n\n${qa(p.faq)}\n`; }
  if (page.kind === 'about') { const a = t.about; return `${head}# ${a.title}\n\n${a.lead}\n\n${a.blocks.map((b) => `## ${b.t}\n\n${b.d}`).join('\n\n')}\n\n## ${a.values.title}\n\n${a.values.items.map(([h, d]) => `- **${h}.** ${d}`).join('\n')}\n`; }
  if (page.kind === 'support') { const contact = [SITE.phone && `Phone: ${SITE.phone}`, SITE.whatsapp && `WhatsApp: +${SITE.whatsapp}`, SITE.email && `Email: ${SITE.email}`].filter(Boolean) as string[]; return `${head}# ${t.support.title}\n\n${t.support.body}\n\n## Contact\n\n${list([`${t.support.inApp}: ${t.support.inAppBody}`, ...contact])}\n\n## Customer questions\n\n${qa(t.faq.items)}\n\n## Partner questions\n\n${qa(t.partner.faq)}\n`; }
  const doc = LEGAL[page.legal!];
  return `${head}# ${doc.title}\n\nLast updated: ${SITE.legalUpdated}\n\n${doc.intro}\n\n${doc.blocks.map(([h, items]) => `## ${h}\n\n${list(items)}`).join('\n\n')}\n`;
}

const english = () => PAGES.filter((p) => p.lang === 'en');
export const markdownFiles = () => english().map((p) => ({ file: mdPath(p.base), body: markdownFor(p) }));

/** The short index AI assistants look for first (see llmstxt.org). */
export function llmsTxt(): string {
  const link = (p: Page) => `- [${p.title.replace(/ \| StepFix$/, '')}](${abs(mdPath(p.base))}): ${p.description}`;
  const pick = (kind: Page['kind']) => english().filter((p) => p.kind === kind).map(link).join('\n');
  return `# StepFix\n\n> StepFix is an on-demand home-services marketplace in India. Customers book a verified plumber, electrician, car mechanic or washroom cleaner from a mobile app, see a fixed visit charge up front (from ${rupee(lowestVisit)}), track the professional live, and approve the price before work starts.\n\n${facts()}\n\nThe website is available in English (${abs('/')}) and Hindi (${abs('/hi')}). The links below are Markdown versions of each page.\n\n## Main pages\n\n${pick('home')}\n${pick('about')}\n${pick('support')}\n\n## Services\n\n${pick('service')}\n\n## For service professionals\n\n${pick('partner')}\n\n## Policies\n\n${pick('legal')}\n\n## Optional\n\n- [Everything in one file](${abs('/llms-full.txt')}): all pages above joined together.\n`;
}
export const llmsFull = () => `# StepFix: full site content\n\n${english().map((p) => markdownFor(p)).join('\n\n---\n\n')}`;
