/**
 * Facts about the business that the pages use. Everything that differs between a test site and the
 * live site comes from website/.env, so nothing here needs editing to go live.
 */
const env = import.meta.env;
const clean = (v: unknown) => String(v ?? '').trim();
const digits = (v: string) => v.replace(/[^\d+]/g, '');

export const SITE = {
  name: 'StepFix',
  /** The public address of this website, without a slash at the end. Empty until a domain is chosen. */
  url: clean(env.VITE_SITE_URL).replace(/\/+$/, ''),
  company: clean(env.VITE_COMPANY_NAME) || 'StepFix',
  address: clean(env.VITE_COMPANY_ADDRESS),
  /** Cities where the service runs, e.g. "Delhi, Noida, Ghaziabad". Empty = no city is named on the site. */
  cities: clean(env.VITE_CITIES).split(',').map((c) => c.trim()).filter(Boolean),
  phone: digits(clean(env.VITE_SUPPORT_PHONE)),
  whatsapp: digits(clean(env.VITE_SUPPORT_WHATSAPP)).replace('+', ''),
  email: clean(env.VITE_SUPPORT_EMAIL),
  /** Store links. An empty link shows the button as "Coming soon". */
  apps: {
    user: { android: clean(env.VITE_USER_APP_ANDROID), ios: clean(env.VITE_USER_APP_IOS) },
    partner: { android: clean(env.VITE_PARTNER_APP_ANDROID), ios: clean(env.VITE_PARTNER_APP_IOS) },
  },
  /** Keep in step with COMMISSION_PCT in backend/.env. */
  commissionPct: Number(clean(env.VITE_COMMISSION_PCT)) || 15,
  legalUpdated: '30 December 2026',
};

export type ServiceId = 'plumber' | 'electrician' | 'car_mechanic' | 'washroom_cleaner';

/** Visit charges are the same numbers the apps show (backend/src/catalog.ts). Change them in both places. */
export const SERVICES: { id: ServiceId; visit: number; grad: [string, string]; accent: string; tint: string; deep: string }[] = [
  { id: 'plumber', visit: 149, grad: ['#5B8CFF', '#1F4FE0'], accent: '#BFE3FF', tint: '#E6EDFF', deep: '#12307F' },
  { id: 'electrician', visit: 149, grad: ['#FFC53D', '#F08C00'], accent: '#FFF3B0', tint: '#FFF2CF', deep: '#6B4700' },
  { id: 'car_mechanic', visit: 249, grad: ['#FF7A70', '#D6323A'], accent: '#FFE08A', tint: '#FFE6E7', deep: '#7A1D21' },
  { id: 'washroom_cleaner', visit: 99, grad: ['#35C9B4', '#078273'], accent: '#C9FFF2', tint: '#DBF5F1', deep: '#07564D' },
];
export const PHOTO: Record<ServiceId, string> = { plumber: '/photos/plumber.jpg', electrician: '/photos/electrician.jpg', car_mechanic: '/photos/car.jpg', washroom_cleaner: '/photos/cleaner.jpg' };
export const serviceOf = (id: string) => SERVICES.find((s) => s.id === id) ?? SERVICES[0];
export const lowestVisit = Math.min(...SERVICES.map((s) => s.visit));

export const LANGUAGES = ['English', 'हिन्दी', 'Hinglish', 'मराठी', 'ગુજરાતી', 'ਪੰਜਾਬੀ', 'বাংলা', 'தமிழ்', 'తెలుగు', 'ಕನ್ನಡ', 'മലയാളം', 'ଓଡ଼ିଆ', 'অসমীয়া'];

export const rupee = (n: number) => `₹${n.toLocaleString('en-IN')}`;
export const telHref = () => (SITE.phone ? `tel:${SITE.phone}` : '');
export const waHref = (text = 'Hello StepFix, I need help.') => (SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}` : '');
export const mailHref = () => (SITE.email ? `mailto:${SITE.email}` : '');
export const hasSupport = () => Boolean(SITE.phone || SITE.whatsapp || SITE.email);

/** Every page of the site, with the title and description search engines show. Used for prerendering and the sitemap. */
export const ROUTES: { path: string; title: string; description: string }[] = [
  { path: '/', title: 'StepFix: plumber, electrician, car mechanic and washroom cleaning at your door', description: `Book a verified plumber, electrician, car mechanic or washroom cleaner in minutes. Fixed visit charge from ${rupee(lowestVisit)}, live tracking, and you approve the price before work starts.` },
  { path: '/partner', title: 'Earn with StepFix: jobs near you for plumbers, electricians, mechanics and cleaners', description: `Join StepFix as a service professional. Get jobs near you, keep ${100 - SITE.commissionPct}% of every bill, work the hours you choose and verify your identity with DigiLocker in minutes.` },
  { path: '/about', title: 'About StepFix', description: 'StepFix makes home repairs simple and fair: clear prices for customers, steady work for skilled professionals.' },
  { path: '/support', title: 'Help and support | StepFix', description: 'Answers to common questions about bookings, prices, payments and safety, and how to reach the StepFix team.' },
  { path: '/terms', title: 'Terms of use | StepFix', description: 'The terms for using the StepFix apps and website.' },
  { path: '/privacy', title: 'Privacy policy | StepFix', description: 'What information StepFix collects, how it is used and the choices you have.' },
  { path: '/delete-account', title: 'Delete your account | StepFix', description: 'How to delete your StepFix account and what happens to your information.' },
];
export const metaFor = (path: string) => ROUTES.find((r) => r.path === (path.replace(/\/+$/, '') || '/')) ?? { path, title: 'Page not found | StepFix', description: 'This page does not exist.' };
