import { LifeBuoy, Mail, MessageCircle, Phone as PhoneIcon } from 'lucide-react';
import { Faq, Section } from '../components/ui';
import { useApp } from '../lib/app';
import { SITE, hasSupport, mailHref, telHref, waHref } from '../lib/site';

export default function Support() {
  const { t } = useApp();
  const s = t.support;
  return (
    <>
      <section className="page-hero">
        <div className="wrap narrow">
          <span className="kicker">{s.kicker}</span>
          <h1>{s.title}</h1>
          <p>{s.body}</p>
        </div>
      </section>
      <Section>
        <div className="contact reveal">
          <div className="contact-card"><span className="ic"><LifeBuoy size={22} aria-hidden="true" /></span><h3>{s.inApp}</h3><p>{s.inAppBody}</p></div>
          {SITE.phone ? <a className="contact-card" href={telHref()}><span className="ic"><PhoneIcon size={22} aria-hidden="true" /></span><h3>{s.call}</h3><p>{SITE.phone}</p></a> : null}
          {SITE.whatsapp ? <a className="contact-card" href={waHref()} target="_blank" rel="noopener noreferrer"><span className="ic"><MessageCircle size={22} aria-hidden="true" /></span><h3>{s.whatsapp}</h3><p>+{SITE.whatsapp}</p></a> : null}
          {SITE.email ? <a className="contact-card" href={mailHref()}><span className="ic"><Mail size={22} aria-hidden="true" /></span><h3>{s.email}</h3><p>{SITE.email}</p></a> : null}
        </div>
        {!hasSupport() ? <p className="note reveal">{s.none}</p> : null}
        <p className="note reveal">{s.partnerNote}</p>
      </Section>
      <Section kicker={t.faq.kicker} title={t.faq.title} center className="alt"><Faq items={[...t.faq.items, ...t.partner.faq]} /></Section>
    </>
  );
}
