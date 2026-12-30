import { ArrowRight } from 'lucide-react';
import { Link, Route, Routes } from 'react-router-dom';
import { Footer, Header } from './components/ui';
import { AppProvider, useApp, useReveal, useScrollMotion } from './lib/app';
import About from './pages/About';
import Home from './pages/Home';
import { DeleteAccount, Privacy, Terms } from './pages/Legal';
import Partner from './pages/Partner';
import Support from './pages/Support';

function NotFound() {
  const { t } = useApp();
  return (
    <section className="page-hero"><div className="wrap narrow"><span className="kicker">404</span><h1>{t.notFound.title}</h1><p>{t.notFound.body}</p><p><Link className="btn dark" to="/">{t.notFound.home}<ArrowRight size={18} /></Link></p></div></section>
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
          <Route path="/" element={<Home />} />
          <Route path="/partner" element={<Partner />} />
          <Route path="/about" element={<About />} />
          <Route path="/support" element={<Support />} />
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
