import { ArrowRight, ChevronDown, Menu, Moon, Smartphone, Sun, X } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link, NavLink, useLocation, type LinkProps } from 'react-router-dom';
import { useApp } from '../lib/app';
import { baseOf, servicePath } from '../lib/seo';
import { SERVICES, SITE, serviceOf } from '../lib/site';
import { ServiceGlyph } from './glyph';

/** A link to another page of the site that stays in the language being read ("/about" becomes "/hi/about" in Hindi). */
export function L({ to, nav, ...rest }: Omit<LinkProps, 'to'> & { to: string; nav?: boolean }) {
  const { href } = useApp();
  return nav ? <NavLink to={href(to)} {...(rest as object)} /> : <Link to={href(to)} {...rest} />;
}

export const Logo = ({ sub }: { sub?: string }) => (
  <L to="/" className="logo" aria-label="StepFix home">
    <img src="/logo.png" alt="" width={38} height={38} />
    <span><b>StepFix</b>{sub ? <small>{sub}</small> : null}</span>
  </L>
);

/** A phone with a real screen from the app inside it. */
export function Phone({ src, alt, className = '', style, eager }: { src: string; alt: string; className?: string; style?: CSSProperties; eager?: boolean }) {
  return (
    <div className={`phone ${className}`} style={style}>
      <span className="notch" aria-hidden="true" />
      <img src={src} alt={alt} width={600} height={1298} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </div>
  );
}

/** A rounded tile with a service drawing on its colour. */
export function ServiceBadge({ id, size = 56, className = '', style }: { id: string; size?: number; className?: string; style?: CSSProperties }) {
  const s = serviceOf(id);
  return (
    <span className={`svc-badge ${className}`} style={{ width: size, height: size, borderRadius: size * 0.3, background: `linear-gradient(140deg, ${s.grad[0]}, ${s.grad[1]})`, ...style }} aria-hidden="true">
      <ServiceGlyph id={id} size={size * 0.62} accent={s.accent} cut={s.grad[1]} />
    </span>
  );
}

/** Download buttons for one of the two apps. A store link that is not set yet shows as "Coming soon". */
export function StoreButtons({ app, dark, id }: { app: 'user' | 'partner'; dark?: boolean; id?: string }) {
  const { t } = useApp();
  const links = SITE.apps[app];
  const one = (href: string, label: string) => href
    ? <a className={`store${dark ? ' on-dark' : ''}`} href={href} target="_blank" rel="noopener noreferrer"><Smartphone size={22} aria-hidden="true" /><span><small>{t.store.on}</small><b>{label}</b></span></a>
    : <span className={`store off${dark ? ' on-dark' : ''}`} aria-disabled="true"><Smartphone size={22} aria-hidden="true" /><span><small>{t.store.soon}</small><b>{label}</b></span></span>;
  return <div className="stores" id={id}>{one(links.android, t.store.android)}{one(links.ios, t.store.ios)}</div>;
}

export function Section({ id, kicker, title, body, children, className = '', center }: { id?: string; kicker?: string; title?: ReactNode; body?: ReactNode; children: ReactNode; className?: string; center?: boolean }) {
  return (
    <section id={id} className={`section ${className}`}>
      <div className="wrap">
        {title ? (
          <header className={`sec-head reveal${center ? ' center' : ''}`}>
            {kicker ? <span className="kicker">{kicker}</span> : null}
            <h2>{title}</h2>
            {body ? <p>{body}</p> : null}
          </header>
        ) : null}
        {children}
      </div>
    </section>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq reveal">
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}<ChevronDown size={20} aria-hidden="true" /></summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** A photo behind a dark block: it drifts slowly as the page scrolls, under a dark wash so text stays readable. */
export function Backdrop({ src, strength = 0.12, position = 'center' }: { src: string; strength?: number; position?: string }) {
  return (
    <div className="backdrop" aria-hidden="true">
      <img src={src} alt="" data-par={strength} style={{ objectPosition: position }} loading="eager" decoding="async" />
      <span className="orb o1" /><span className="orb o2" />
    </div>
  );
}

/** A photograph in a rounded frame. It zooms gently when hovered. */
export function Photo({ src, alt, className = '', ratio = '3 / 2', position = 'center', children }: { src: string; alt: string; className?: string; ratio?: string; position?: string; children?: ReactNode }) {
  return (
    <figure className={`photo ${className}`} style={{ aspectRatio: ratio }}>
      <img src={src} alt={alt} loading="lazy" decoding="async" style={{ objectPosition: position }} />
      {children}
    </figure>
  );
}

/** A number that counts up from zero the first time it is seen, e.g. "₹99" or "100%". */
export function Count({ value }: { value: string }) {
  const ref = useRef<HTMLElement>(null);
  const m = value.match(/^(\D*)(\d[\d,]*)(.*)$/);
  useEffect(() => {
    const el = ref.current;
    if (!el || !m || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const target = Number(m[2].replace(/,/g, ''));
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const k = Math.min(1, (now - start) / 1100), eased = 1 - Math.pow(1 - k, 3);
        el.textContent = m[1] + Math.round(target * eased).toLocaleString('en-IN') + m[3];
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <b ref={ref}>{value}</b>;
}

/** A row of words that slides sideways for ever; it pauses when hovered. */
export function Marquee({ items }: { items: { text: string; color: string }[] }) {
  const row = (hidden: boolean) => <ul aria-hidden={hidden}>{items.map((i, n) => <li key={n}><i style={{ background: i.color }} />{i.text}</li>)}</ul>;
  return <div className="marquee">{row(false)}{row(true)}</div>;
}

/** Faint city roads drawn behind the dark hero, with one lit-up route. */
export function Roads() {
  return (
    <svg className="roads" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="glow" cx="72%" cy="42%" r="55%"><stop offset="0" stopColor="#C8F53C" stopOpacity=".22" /><stop offset="1" stopColor="#C8F53C" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="1200" height="700" fill="url(#glow)" />
      <g stroke="#FFFFFF" strokeOpacity=".06" strokeWidth="22" fill="none" strokeLinecap="round">
        <path d="M-40 180H1240M-40 470H1240M210-40V740M560-40V740M930-40V740" />
        <path d="M-40 640 420 300 760 300 1240 40" strokeWidth="30" strokeOpacity=".04" />
      </g>
      <g stroke="#FFFFFF" strokeOpacity=".09" strokeWidth="2" strokeDasharray="14 16" fill="none">
        <path d="M-40 180H1240M-40 470H1240M210-40V740M560-40V740M930-40V740" />
      </g>
      <path className="route" d="M720 700V470H930V180" stroke="#C8F53C" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 14" />
    </svg>
  );
}

export function Header() {
  const { t, lang, other, theme, toggleTheme } = useApp();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 12);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open]);
  const partner = baseOf(pathname).startsWith('/partner');
  const links = (
    <>
      <L to="/#services">{t.nav.services}</L>
      <L to="/#how">{t.nav.how}</L>
      <L nav to="/partner">{t.nav.partner}</L>
      <L nav to="/about">{t.nav.about}</L>
      <L nav to="/support">{t.nav.support}</L>
    </>
  );
  return (
    <header className={`top${solid || open ? ' solid' : ''}`}>
      <div className="wrap bar">
        <Logo />
        <nav className="links" aria-label="Main">{links}</nav>
        <div className="tools">
          <Link className="chip" to={other} lang={lang === 'en' ? 'hi' : 'en'} hrefLang={lang === 'en' ? 'hi' : 'en'}>{t.nav.lang}</Link>
          <button className="icon-btn" onClick={toggleTheme} aria-label={t.nav.theme} title={t.nav.theme}>{theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}</button>
          <L className="btn lime sm hide-s" to={partner ? '/partner#get-partner' : '/#get'}>{t.nav.get}</L>
          <button className="icon-btn show-s" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? t.nav.close : t.nav.menu}>{open ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      {open ? (
        <nav className="sheet" aria-label="Menu" onClick={() => setOpen(false)}>
          {links}
          <L className="btn lime" to={partner ? '/partner#get-partner' : '/#get'}>{t.nav.get}<ArrowRight size={18} /></L>
        </nav>
      ) : null}
    </header>
  );
}

export function Footer() {
  const { t } = useApp();
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <Logo />
            <p>{t.footer.line}</p>
            {SITE.cities.length ? <p className="faint">{SITE.cities.join(' · ')}</p> : null}
          </div>
          <div><h3>{t.nav.services}</h3>{SERVICES.map((s) => <L key={s.id} to={servicePath(s.id)}>{t.services.items[s.id].name}</L>)}</div>
          <div><h3>{t.footer.company}</h3><L to="/#how">{t.nav.how}</L><L to="/partner">{t.nav.partner}</L><L to="/about">{t.nav.about}</L><L to="/support">{t.nav.support}</L></div>
          <div><h3>{t.footer.legal}</h3><L to="/terms">{t.footer.terms}</L><L to="/privacy">{t.footer.privacy}</L><L to="/delete-account">{t.footer.del}</L></div>
        </div>
        <div className="foot-end">
          <span>© {new Date().getFullYear()} {SITE.company}. {t.footer.rights}</span>
          <span>{SITE.address || t.footer.made}</span>
        </div>
      </div>
    </footer>
  );
}
