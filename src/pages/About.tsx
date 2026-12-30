import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Phone, Photo, Section, ServiceBadge } from '../components/ui';
import { useApp } from '../lib/app';
import { SERVICES } from '../lib/site';

export default function About() {
  const { t } = useApp();
  const a = t.about;
  return (
    <>
      <section className="page-hero">
        <div className="wrap narrow">
          <span className="kicker">{a.kicker}</span>
          <h1>{a.title}</h1>
          <p>{a.lead}</p>
          <div className="row-badges" aria-hidden="true">{SERVICES.map((s) => <ServiceBadge key={s.id} id={s.id} size={58} />)}</div>
        </div>
      </section>
      <Section>
        <div className="about-grid">
          <div className="stack">
            {a.blocks.map((b, i) => <article key={b.t} className="feat reveal" style={{ transitionDelay: `${i * 70}ms` }}><h3>{b.t}</h3><p>{b.d}</p></article>)}
          </div>
          <div className="safety-art reveal from-right"><Photo src="/photos/sofa.jpg" alt={t.alt.sofa} ratio="4 / 5" position="62% center" /><Phone src="/screens/home.jpg" alt="" /></div>
        </div>
      </Section>
      <Section title={a.values.title} className="alt" center>
        <ul className="values">{a.values.items.map(([h, d], i) => <li key={h} className="reveal" style={{ transitionDelay: `${i * 60}ms` }}><b>{h}</b><span>{d}</span></li>)}</ul>
        <p className="center-row reveal"><Link className="btn dark" to="/#get">{t.nav.get}<ArrowRight size={18} /></Link><Link className="btn ghost" to="/partner">{t.partnerBand.cta}</Link></p>
      </Section>
    </>
  );
}
