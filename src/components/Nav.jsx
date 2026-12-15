import { useEffect, useState } from 'react';
import { site } from '../data.js';
import { IconEnvelope, IconMenu, IconClose } from './Icons.jsx';

const LINKS = [
  ['#invite', 'الدعوة'],
  ['#date', 'الموعد'],
  ['#program', 'البرنامج'],
  ['#place', 'المكان'],
  ['#album', 'الألبوم'],
  ['#media', 'الفيديو'],
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 30);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);

  return (
    <header className={'nav' + (solid ? ' is-solid' : '') + (open ? ' is-open' : '')}>
      <div className="nav-in">
        <a className="nav-mono" href="#top" aria-label={site.names} onClick={() => setOpen(false)}>
          <span>{site.monogram[0]}</span><em>&amp;</em><span>{site.monogram[1]}</span>
        </a>
        <nav className="nav-links" aria-label="أقسام الموقع">
          {LINKS.map(([h, t]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
        </nav>
        <a className="btn btn-gold btn-sm nav-cta glow" href={site.invitationUrl} target="_blank" rel="noopener">
          <IconEnvelope /> افتح الدعوة
        </a>
        <button className="nav-menu" type="button" aria-label="القائمة" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </div>
    </header>
  );
}
