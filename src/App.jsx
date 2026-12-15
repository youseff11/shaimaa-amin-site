import { useEffect } from 'react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import { Ayah, Invite, Program, Place, Rsvp, Thanks, Footer } from './components/Sections.jsx';
import DateSection from './components/DateSection.jsx';
import Album from './components/Album.jsx';
import Media from './components/Media.jsx';

// ظهور ناعم للعناصر أول ما توصل للشاشة (مرة واحدة)
function useReveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll('.rv')];
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((e) => e.classList.add('in'));
      return undefined;
    }
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

export default function App() {
  useReveal();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Ayah />
        <Invite />
        <DateSection />
        <Program />
        <Place />
        <Rsvp />
        <Album />
        <Media />
        <Thanks />
      </main>
      <Footer />
    </>
  );
}
