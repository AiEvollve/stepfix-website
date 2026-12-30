import { BellRing, Check, Clock, FileText, Languages, Navigation, Wallet } from 'lucide-react';
import { Backdrop, Faq, Phone, Photo, Section, StoreButtons } from '../components/ui';
import { useApp } from '../lib/app';

const ICONS = [BellRing, Wallet, Clock, FileText, Navigation, Languages];
const STEP_SCREENS = ['/screens/p-home.jpg', '/screens/p-services.jpg', '/screens/p-verified.jpg', '/screens/p-riding.jpg'];

export default function Partner() {
  const { t } = useApp();
  const p = t.partner;
  return (
    <>
      <section className="hero">
        <Backdrop src="/photos/city.jpg" position="center 40%" />
        <div className="wrap hero-grid">
          <div className="hero-copy rise">
            <span className="pill"><i />{p.tag}</span>
            <h1 className="lines"><span><i>{p.title[0]} {p.title[1]}</i></span><span><i><em>{p.title[2]}</em></i></span></h1>
            <p>{p.body}</p>
            <StoreButtons app="partner" dark />
            <ul className="ticks">{p.facts.map((f) => <li key={f}><Check size={16} aria-hidden="true" />{f}</li>)}</ul>
          </div>
          <div className="hero-art with-photo">
            <Photo className="hero-photo" src="/photos/partner.jpg" alt={t.alt.partner} ratio="3 / 4" position="center 15%" />
            <Phone className="front" src="/screens/p-offer.jpg" alt="" eager />
            <span className="toast t1"><BellRing size={16} />{t.store.partner}</span>
            <span className="toast t2"><Wallet size={16} />{p.facts[0]}</span>
          </div>
        </div>
      </section>

      <Section kicker={p.benefits.kicker} title={p.benefits.title}>
        <div className="grid3">
          {p.benefits.items.map((b, i) => { const Icon = ICONS[i]; return (
            <article key={b.t} className="feat reveal" style={{ transitionDelay: `${(i % 3) * 60}ms` }}><span className="ic"><Icon size={22} aria-hidden="true" /></span><h3>{b.t}</h3><p>{b.d}</p></article>
          ); })}
        </div>
      </Section>

      <Section kicker={p.steps.kicker} title={p.steps.title} className="alt">
        <ol className="join">
          {p.steps.items.map((s, i) => (
            <li key={s.t} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <Phone src={STEP_SCREENS[i]} alt={s.t} />
              <span className="n">{i + 1}</span>
              <b>{s.t}</b>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title={p.need.title}>
        <ul className="checks two reveal">{p.need.items.map((n) => <li key={n}><span><Check size={16} aria-hidden="true" /></span>{n}</li>)}</ul>
      </Section>

      <Section kicker={t.faq.kicker} title={t.faq.title} center className="alt"><Faq items={p.faq} /></Section>

      <section className="section">
        <div className="wrap">
          <div className="cta reveal">
            <Backdrop src="/photos/city.jpg" strength={0.08} />
            <h2>{p.cta.title}</h2>
            <p>{p.cta.body}</p>
            <StoreButtons app="partner" dark id="get-partner" />
          </div>
        </div>
      </section>
    </>
  );
}
