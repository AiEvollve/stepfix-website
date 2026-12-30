import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { COPY, type Copy, type Lang } from './copy';
import { baseOf, langOf, localize, metaFor, pageFor } from './seo';

interface Ctx { lang: Lang; t: Copy; /** Turns "/partner" into the address for the language being read. */ href: (to: string) => string; /** This same page in the other language. */ other: string; theme: 'light' | 'dark'; toggleTheme: () => void }
const AppCtx = createContext<Ctx>({ lang: 'en', t: COPY.en, href: (to) => to, other: '/hi', theme: 'light', toggleTheme: () => {} });
export const useApp = () => useContext(AppCtx);

/**
 * Language and light/dark choice for the whole site. The language comes from the address: /partner is English
 * and /hi/partner is Hindi, so each language is a real page that search engines and AI assistants can read.
 */
export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const { pathname, hash } = useLocation();
  const lang = langOf(pathname);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => {
    const m = metaFor(pathname);
    document.title = m.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', m.description);
  }, [pathname]);
  // A link to a section scrolls to it; a new page starts at the top.
  useEffect(() => {
    if (hash) { const el = document.getElementById(hash.slice(1)); if (el) { el.scrollIntoView(); return; } }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  const href = useCallback((to: string) => localize(to, lang), [lang]);
  // Pages that exist only in English (the legal ones) send a Hindi reader to the Hindi home page.
  const other = lang === 'hi' ? baseOf(pathname) : pageFor(pathname)?.both === false ? '/hi' : localize(baseOf(pathname), 'hi');
  const toggleTheme = useCallback(() => setTheme((c) => { const n = c === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = n; try { localStorage.setItem('stepfix.theme', n); } catch { /* ignore */ } return n; }), []);
  const value = useMemo(() => ({ lang, t: COPY[lang], href, other, theme, toggleTheme }), [lang, href, other, theme, toggleTheme]);
  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

/**
 * Fades a block in the first time it scrolls into view. Without JavaScript the block is simply visible.
 * It also watches for blocks that appear later (when the visitor moves to another page or switches language),
 * so nothing stays hidden until a refresh.
 */
export function useReveal() {
  useEffect(() => {
    const show = (el: Element) => el.classList.add('in');
    if (!('IntersectionObserver' in window)) { document.querySelectorAll('.reveal').forEach(show); return; }
    const io = new IntersectionObserver((entries) => { for (const e of entries) if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } }, { rootMargin: '0px 0px -8% 0px' });
    const scan = () => document.querySelectorAll('.reveal:not(.in)').forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.getElementById('root') ?? document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
}

/**
 * Scroll-driven motion for the whole site: the thin progress line under the header and the slow drift of
 * background photos. One listener, updated once per frame. Switched off for people who ask for less motion.
 */
export function useScrollMotion() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const paint = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      document.documentElement.style.setProperty('--progress', String(max > 0 ? Math.min(1, scrollY / max) : 0));
      for (const el of document.querySelectorAll<HTMLElement>('[data-par]')) {
        const box = el.parentElement!.getBoundingClientRect();
        if (box.bottom < -200 || box.top > innerHeight + 200) continue;
        const offset = (box.top + box.height / 2 - innerHeight / 2) * Number(el.dataset.par || 0.12);
        el.style.transform = `translate3d(0, ${(-offset).toFixed(1)}px, 0) scale(1.18)`;
      }
    };
    const on = () => { if (!frame) frame = requestAnimationFrame(paint); };
    // The dark hero gets a soft light that follows the pointer, and service cards lean towards it.
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const target = e.target as HTMLElement;
      const hero = target.closest<HTMLElement>('.hero');
      if (hero) { const b = hero.getBoundingClientRect(); hero.style.setProperty('--mx', `${e.clientX - b.left}px`); hero.style.setProperty('--my', `${e.clientY - b.top}px`); }
      const card = target.closest<HTMLElement>('[data-tilt]');
      for (const el of document.querySelectorAll<HTMLElement>('[data-tilt].tilting')) if (el !== card) { el.classList.remove('tilting'); el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); }
      if (card) { const b = card.getBoundingClientRect(); card.classList.add('tilting'); card.style.setProperty('--ry', `${(((e.clientX - b.left) / b.width) - 0.5) * 10}deg`); card.style.setProperty('--rx', `${(0.5 - (e.clientY - b.top) / b.height) * 8}deg`); }
    };
    paint(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); addEventListener('pointermove', move, { passive: true });
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); removeEventListener('pointermove', move); cancelAnimationFrame(frame); };
  }, []);
}
