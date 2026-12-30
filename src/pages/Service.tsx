import { ArrowRight, Check, ChevronRight, Clock, IndianRupee, ReceiptText } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { Backdrop, Faq, L, Photo, Section, ServiceBadge, StoreButtons } from '../components/ui';
import { useApp } from '../lib/app';
import { servicePath } from '../lib/seo';
import { PHOTO, SERVICES, rupee } from '../lib/site';

/** One page per service (for example /services/plumber): what is fixed, what it costs and how the price works. */
export default function Service() {
  const { t } = useApp();
  const { slug } = useParams();
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return <section className="page-hero"><div className="wrap narrow"><span className="kicker">404</span><h1>{t.notFound.title}</h1><p>{t.notFound.body}</p><p><L className="btn dark" to="/">{t.notFound.home}<ArrowRight size={18} /></L></p></div></section>;
  const c = t.services.items[s.id], p = t.servicePage, item = p.items[s.id];
  const vars = { ['--g1' as string]: s.grad[0], ['--g2' as string]: s.grad[1], ['--tint' as string]: s.tint, ['--deep' as string]: s.deep };
  return (
    <div style={vars}>
      <section className="page-hero svc-hero">
        <div className="wrap svc-hero-grid">
          <div className="rise">
            <nav className="crumbs" aria-label="Breadcrumb"><L to="/">{p.home}</L><ChevronRight size={14} aria-hidden="true" /><L to="/#services">{p.services}</L><ChevronRight size={14} aria-hidden="true" /><span aria-current="page">{c.name}</span></nav>
            <h1>{item.h1}</h1>
            <p>{item.about}</p>
            <StoreButtons app="user" />
          </div>
          <div className="svc-hero-art">
            <Photo src={PHOTO[s.id]} alt={t.alt[s.id]} ratio="4 / 3" />
            <ServiceBadge id={s.id} size={84} />
          </div>
        </div>
        <div className="wrap">
          <ul className="facts reveal">
            <li><span className="ic"><IndianRupee size={20} aria-hidden="true" /></span><small>{p.visit}</small><b>{rupee(s.visit)}</b></li>
            <li><span className="ic"><Clock size={20} aria-hidden="true" /></span><small>{p.time}</small><b>{s.minutes} {p.mins}</b></li>
            <li><span className="ic"><ReceiptText size={20} aria-hidden="true" /></span><small>{p.estimate}</small><b>{rupee(s.costMin)} – {rupee(s.costMax)}</b></li>
          </ul>
          <p className="note reveal">{p.estimateNote}</p>
        </div>
      </section>

      <Section title={p.includes} body={c.line}>
        <ul className="checks two reveal">{c.jobs.map((j) => <li key={j}><span><Check size={16} aria-hidden="true" /></span>{j}</li>)}</ul>
      </Section>

      <Section title={p.priceTitle} className="alt">
        <ol className="price-steps">{p.price.map((x, i) => <li key={x} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}><span className="n">{i + 1}</span><p>{x}</p></li>)}</ol>
      </Section>

      <Section kicker={t.faq.kicker} title={t.faq.title} center><Faq items={[...item.faq, ...t.faq.items.slice(0, 3)]} /></Section>

      <Section title={p.other} className="alt">
        <div className="others">
          {SERVICES.filter((o) => o.id !== s.id).map((o) => (
            <L key={o.id} to={servicePath(o.id)} className="other reveal">
              <ServiceBadge id={o.id} size={52} />
              <span><b>{t.services.items[o.id].name}</b><small>{p.visit} {rupee(o.visit)}</small></span>
              <ArrowRight size={18} aria-hidden="true" />
            </L>
          ))}
        </div>
      </Section>

      <section className="section">
        <div className="wrap">
          <div className="cta reveal">
            <Backdrop src="/photos/sofa.jpg" strength={0.08} position="center 30%" />
            <h2>{t.cta.title}</h2>
            <p>{t.cta.body}</p>
            <StoreButtons app="user" dark />
          </div>
        </div>
      </section>
    </div>
  );
}
