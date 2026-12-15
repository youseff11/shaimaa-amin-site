import { useEffect } from 'react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Gallery from './components/Gallery.jsx';
import Media from './components/Media.jsx';
import { InviteBand, Footer } from './components/Bits.jsx';

// ظهور ناعم للعناصر أول ما توصل للشاشة (مرة واحدة)، وبيلقط العناصر اللي بتتضاف بعدين
function useReveal() {
  useEffect(() => {
    const reduce = !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = reduce ? null : new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    const scan = () => document.querySelectorAll('.rv:not([data-rv])').forEach((e) => {
      e.setAttribute('data-rv', '1');
      if (reduce) e.classList.add('in'); else io.observe(e);
    });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.getElementById('root'), { childList: true, subtree: true });
    return () => { mo.disconnect(); if (io) io.disconnect(); };
  }, []);
}

export default function App() {
  useReveal();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Gallery />
        <Media />
        <InviteBand />
      </main>
      <Footer />
    </>
  );
}
