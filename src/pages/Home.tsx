import { ArrowRight, BadgeCheck, Check, Clock, KeyRound, Languages, MapPinned, MessageCircle, ReceiptText, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Backdrop, L, Count, Faq, Marquee, Phone, Photo, Section, ServiceBadge, StoreButtons } from '../components/ui';
import { useApp } from '../lib/app';
import { servicePath } from '../lib/seo';
import { LANGUAGES, PHOTO, SERVICES, rupee } from '../lib/site';

const STEP_SCREENS = ['/screens/report.jpg', '/screens/accepted.jpg', '/screens/tracking.jpg', '/screens/quote.jpg'];
const FEATURE_ICONS = [MapPinned, ReceiptText, BadgeCheck, KeyRound, MessageCircle, Languages];

export default function Home() {
  const { t } = useApp();
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  // The four steps play by themselves until the visitor picks one.
  useEffect(() => {
    if (!auto || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setStep((s) => (s + 1) % 4), 4200);
    return () => clearInterval(id);
  }, [auto]);
  const pick = (i: number) => { setAuto(false); setStep(i); };
  const jobs = SERVICES.flatMap((s) => t.services.items[s.id].jobs.slice(0, 4).map((text) => ({ text, color: s.grad[1] })));
  const q = t.features.quote;
  const total = q.rows.reduce((sum, r) => sum + r[1], 0);

  return (
    <>
      <section className="hero">
        <Backdrop src="/photos/city.jpg" position="center 60%" />
        <div className="wrap hero-grid">
          <div className="hero-copy rise">
            <span className="pill"><i />{t.hero.tag}</span>
            <h1 className="lines"><span><i>{t.hero.title[0]}</i></span><span><i>{t.hero.title[1]}</i></span><span><i><em>{t.hero.title[2]}</em></i></span></h1>
            <p>{t.hero.body}</p>
            <StoreButtons app="user" dark />
            <ul className="ticks">{t.hero.facts.map((f) => <li key={f}><Check size={16} aria-hidden="true" />{f}</li>)}</ul>
          </div>
          <div className="hero-art" aria-hidden="true">
            <Phone className="back" src="/screens/home.jpg" alt="" eager />
            <Phone className="front" src="/screens/tracking.jpg" alt="" eager />
            <ServiceBadge id="electrician" size={76} className="float f1" />
            <ServiceBadge id="plumber" size={68} className="float f2" />
            <ServiceBadge id="car_mechanic" size={64} className="float f3" />
            <ServiceBadge id="washroom_cleaner" size={72} className="float f4" />
            <span className="toast t1"><Clock size={16} />{t.hero.eta}</span>
            <span className="toast t2"><ShieldCheck size={16} />{t.hero.verified}</span>
          </div>
        </div>
        <span className="cue" aria-hidden="true"><i /></span>
      </section>

      <div className="wrap">
        <ul className="strip reveal">
          {t.strip.map((s) => <li key={s.l}><Count value={s.n} /><span>{s.l}</span></li>)}
        </ul>
      </div>
      <Marquee items={jobs} />

      <Section id="services" kicker={t.services.kicker} title={t.services.title} body={t.services.body}>
        <div className="svc-grid">
          {SERVICES.map((s, i) => {
            const c = t.services.items[s.id];
            return (
              <article key={s.id} className="svc-card reveal" data-tilt style={{ ['--g1' as string]: s.grad[0], ['--g2' as string]: s.grad[1], ['--tint' as string]: s.tint, ['--deep' as string]: s.deep, transitionDelay: `${i * 60}ms` }}>
                <Photo src={PHOTO[s.id]} alt={t.alt[s.id]} ratio="16 / 11" />
                <div className="svc-top">
                  <ServiceBadge id={s.id} size={60} />
                  <div className="price"><small>{t.services.visit}</small><b>{rupee(s.visit)}</b></div>
                </div>
                <h3><L to={servicePath(s.id)}>{c.name}</L></h3>
                <p>{c.line}</p>
                <span className="mini">{t.services.popular}</span>
                <ul className="tags">{c.jobs.map((j) => <li key={j}>{j}</li>)}</ul>
                <L className="more" to={servicePath(s.id)} aria-label={`${c.name}: ${t.servicePage.details}`}>{t.servicePage.details}<ArrowRight size={16} aria-hidden="true" /></L>
              </article>
            );
          })}
        </div>
      </Section>

      <Section id="how" kicker={t.how.kicker} title={t.how.title} className="alt">
        <div className="how">
          <div className="how-phone reveal"><Phone key={step} className="swap" src={STEP_SCREENS[step]} alt={t.how.steps[step].t} /></div>
          <ol className="steps reveal">
            {t.how.steps.map((s, i) => (
              <li key={s.t}>
                <button className={(i === step ? 'on' : '') + (auto ? ' auto' : '')} onClick={() => pick(i)} aria-pressed={i === step}>
                  <span className="n">{i + 1}</span>
                  <span><b>{s.t}</b><span>{s.d}</span></span>
                  <i className="bar" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section kicker={t.features.kicker} title={t.features.title}>
        <div className="bento">
          {t.features.items.map((f, i) => {
            const Icon = FEATURE_ICONS[i];
            return (
              <article key={f.t} className={`feat reveal b${i}`}>
                <span className="ic"><Icon size={22} aria-hidden="true" /></span>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
                {i === 0 ? (
                  <svg className="mini-map" viewBox="0 0 420 150" aria-hidden="true">
                    <g stroke="currentColor" strokeOpacity=".12" strokeWidth="14" fill="none" strokeLinecap="round"><path d="M-10 40H430M-10 115H430M90-10V160M250-10V160M360-10V160" /></g>
                    <path d="M40 115H250V40H360" stroke="#257DE0" strokeOpacity=".25" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /><path className="draw" pathLength={1} d="M40 115H250V40H360" stroke="#257DE0" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="40" cy="115" r="9" fill="#0B0F14" stroke="#C8F53C" strokeWidth="4" /><circle className="car" r="9" fill="#257DE0" stroke="#fff" strokeWidth="3" />
                    <path d="M360 22c-8 0-14 6-14 14 0 10 14 22 14 22s14-12 14-22c0-8-6-14-14-14Z" fill="#D6323A" /><circle cx="360" cy="36" r="5" fill="#fff" />
                  </svg>
                ) : null}
                {i === 1 ? (
                  <div className="quote-card" aria-hidden="true">
                    <b>{q.title}</b>
                    {q.rows.map((r) => <div key={r[0]}><span>{r[0]}</span><span>{rupee(r[1])}</span></div>)}
                    <div className="sum"><span>{q.total}</span><span>{rupee(total)}</span></div>
                    <div className="acts"><span className="no">{q.decline}</span><span className="yes"><Check size={15} />{q.approve}</span></div>
                  </div>
                ) : null}
                {i === 5 ? <ul className="langs" aria-hidden="true">{LANGUAGES.map((l) => <li key={l}>{l}</li>)}</ul> : null}
              </article>
            );
          })}
        </div>
      </Section>

      <Section kicker={t.safety.kicker} title={t.safety.title} body={t.safety.body} className="alt">
        <div className="safety">
          <ul className="checks reveal from-left">{t.safety.points.map((p) => <li key={p}><span><Check size={16} aria-hidden="true" /></span>{p}</li>)}</ul>
          <div className="safety-art reveal from-right"><Photo src="/photos/door.jpg" alt={t.alt.door} ratio="4 / 5" position="35% center" /><Phone src="/screens/accepted.jpg" alt="" /><span className="toast t3"><ShieldCheck size={16} />{t.hero.verified}</span></div>
        </div>
      </Section>

      <section className="section">
        <div className="wrap">
          <div className="band reveal">
            <div>
              <span className="kicker">{t.partnerBand.kicker}</span>
              <h2>{t.partnerBand.title}</h2>
              <p>{t.partnerBand.body}</p>
              <L className="btn lime" to="/partner">{t.partnerBand.cta}<ArrowRight size={18} /></L>
            </div>
            <div className="band-art"><Photo src="/photos/partner.jpg" alt={t.alt.partner} ratio="3 / 4" position="center 20%" /><Phone src="/screens/p-offer.jpg" alt="" /></div>
          </div>
        </div>
      </section>

      <Section id="faq" kicker={t.faq.kicker} title={t.faq.title} center><Faq items={t.faq.items} /></Section>

      <section className="section">
        <div className="wrap">
          <div className="cta reveal">
            <Backdrop src="/photos/sofa.jpg" strength={0.08} position="center 30%" />
            <h2>{t.cta.title}</h2>
            <p>{t.cta.body}</p>
            <StoreButtons app="user" dark id="get" />
          </div>
        </div>
      </section>
    </>
  );
}
