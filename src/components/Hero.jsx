import { useEffect, useState } from 'react';
import { site } from '../data.js';
import { IconEnvelope, IconCamera, IconPlay } from './Icons.jsx';
import { Corners, GoldDust } from './Ornaments.jsx';

function left(target) {
  const ms = Math.max(0, new Date(target).getTime() - Date.now());
  const s = Math.floor(ms / 1000);
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60, done: ms === 0 };
}
const pad = (n) => String(n).padStart(2, '0');

export default function Hero() {
  const [t, setT] = useState(() => left(site.date));
  useEffect(() => { const id = setInterval(() => setT(left(site.date)), 1000); return () => clearInterval(id); }, []);
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true" />
      <GoldDust />
      <div className="hero-frame" aria-hidden="true"><Corners /></div>
      <div className="hero-in wrap">
        <div className="medal rv" aria-hidden="true">
          <div className="medal-in"><span>{site.monogram[0]}</span><em>&amp;</em><span>{site.monogram[1]}</span></div>
        </div>
        <p className="script hero-script rv d1">The Wedding of</p>
        <h1 className="hero-names gold-text rv d1">{site.names}</h1>
        <p className="hero-date rv d2"><span>{site.dateText}</span></p>
        <p className="hero-place rv d2">{site.dateLong} · {site.place}</p>

        {t.done ? (
          <p className="hero-today rv d3">الليلة ليلتنا .. شكرًا لوجودكم</p>
        ) : (
          <div className="cd rv d3" role="timer" aria-label="العد التنازلي للفرح">
            {[['يوم', t.d, false], ['ساعة', t.h, true], ['دقيقة', t.m, true], ['ثانية', t.s, true]].map(([l, v, p], i) => (
              <div className="cd-cell" key={l}>
                {i > 0 && <i className="cd-dot" aria-hidden="true" />}
                <div className="cd-box"><b>{p ? pad(v) : v}</b><span>{l}</span></div>
              </div>
            ))}
          </div>
        )}

        <div className="hero-act rv d3">
          <a className="btn btn-gold btn-lg glow sheen" href={site.invitationUrl} target="_blank" rel="noopener"><IconEnvelope /> افتح الدعوة</a>
        </div>
        <nav className="hero-links rv d3" aria-label="روابط سريعة">
          <a href="#gallery"><IconCamera /> صور المعازيم</a>
          <i aria-hidden="true" />
          <a href="#film"><IconPlay /> فيلم الفرح</a>
        </nav>
      </div>
      <a className="hero-cue" href="#gallery" aria-label="انزل للصور"><i /></a>
    </section>
  );
}
