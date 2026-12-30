import { ArrowRight } from 'lucide-react';
import { Route, Routes } from 'react-router-dom';
import { Footer, Header, L } from './components/ui';
import { AppProvider, useApp, useReveal, useScrollMotion } from './lib/app';
import About from './pages/About';
import Home from './pages/Home';
import { DeleteAccount, Privacy, Terms } from './pages/Legal';
import Partner from './pages/Partner';
import Service from './pages/Service';
import Support from './pages/Support';

function NotFound() {
  const { t } = useApp();
  return (
    <section className="page-hero"><div className="wrap narrow"><span className="kicker">404</span><h1>{t.notFound.title}</h1><p>{t.notFound.body}</p><p><L className="btn dark" to="/">{t.notFound.home}<ArrowRight size={18} /></L></p></div></section>
  );
}

function Shell() {
  useReveal();
  useScrollMotion();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <span className="progress" aria-hidden="true" />
      <Header />
      <main id="main">
        <Routes>
          {/* Every page below exists twice: in English at its own address and in Hindi under /hi. */}
          {['', '/hi'].map((pre) => [
            <Route key={pre} path={pre || '/'} element={<Home />} />,
            <Route key={`${pre}p`} path={`${pre}/partner`} element={<Partner />} />,
            <Route key={`${pre}a`} path={`${pre}/about`} element={<About />} />,
            <Route key={`${pre}s`} path={`${pre}/support`} element={<Support />} />,
            <Route key={`${pre}v`} path={`${pre}/services/:slug`} element={<Service />} />,
          ])}
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/delete-account" element={<DeleteAccount />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return <AppProvider><Shell /></AppProvider>;
}
