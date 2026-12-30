import { L } from '../components/ui';
import { LEGAL, type LegalDoc } from '../lib/legal';
import { SITE } from '../lib/site';

function Doc({ doc }: { doc: LegalDoc }) {
  return (
    <article className="doc">
      <div className="wrap narrow">
        <h1>{doc.title}</h1>
        <p className="faint">Last updated: {SITE.legalUpdated}</p>
        <p className="lead">{doc.intro}</p>
        {doc.blocks.map(([h, items]) => (
          <section key={h}>
            <h2>{h}</h2>
            <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
          </section>
        ))}
        <p className="faint">See also: <L to="/terms">Terms of use</L> · <L to="/privacy">Privacy policy</L> · <L to="/delete-account">Delete account</L></p>
      </div>
    </article>
  );
}

export const Terms = () => <Doc doc={LEGAL.terms} />;
export const Privacy = () => <Doc doc={LEGAL.privacy} />;
export const DeleteAccount = () => <Doc doc={LEGAL.delete} />;
