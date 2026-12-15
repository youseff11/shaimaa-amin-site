import { useCallback, useEffect, useRef, useState } from 'react';
import { album, drive } from '../data.js';
import { IconCamera, IconUpload, IconClose, IconChevron } from './Icons.jsx';

function Lightbox({ items, index, onClose, onGo }) {
  const sx = useRef(null);
  const it = items[index];
  const go = useCallback((d) => onGo((index + d + items.length) % items.length), [index, items.length, onGo]);
  useEffect(() => {
    const k = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') go(1);    // الموقع عربي: الشمال = اللي بعده
      if (e.key === 'ArrowRight') go(-1);
    };
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [go, onClose]);
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label="عرض الصورة" onClick={onClose}
      onTouchStart={(e) => { sx.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { if (sx.current === null) return; const dx = e.changedTouches[0].clientX - sx.current; sx.current = null; if (Math.abs(dx) > 50) go(dx > 0 ? 1 : -1); }}>
      <button className="lb-x" type="button" aria-label="قفل" onClick={onClose}><IconClose /></button>
      {items.length > 1 && <button className="lb-n prev" type="button" aria-label="السابقة" onClick={(e) => { e.stopPropagation(); go(-1); }}><IconChevron dir="right" /></button>}
      <figure className="lb-fig" onClick={(e) => e.stopPropagation()}>
        <img src={it.src} alt={it.caption || ''} />
        {it.caption && <figcaption>{it.caption}</figcaption>}
      </figure>
      {items.length > 1 && <button className="lb-n next" type="button" aria-label="التالية" onClick={(e) => { e.stopPropagation(); go(1); }}><IconChevron dir="left" /></button>}
      <p className="lb-c">{index + 1} / {items.length}</p>
    </div>
  );
}

export default function Album() {
  const [open, setOpen] = useState(-1);
  const has = album.length > 0;
  return (
    <section className="sec album" id="album">
      <div className="wrap">
        <div className="sec-hd">
          <p className="eyebrow rv">لحظاتنا معكم</p>
          <h2 className="h2 rv d1">ألبوم الفرح</h2>
        </div>
        {has ? (
          <div className="grid">
            {album.map((a, i) => (
              <button type="button" className="grid-it rv" key={a.src + i} onClick={() => setOpen(i)} aria-label={a.caption || 'صورة ' + (i + 1)}>
                <img src={a.src} alt={a.caption || ''} loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        ) : (
          <div className="soon rv d2">
            <span className="soon-ic"><IconCamera /></span>
            <p className="soon-h">الصور هتنزل هنا بعد الفرح</p>
            <p className="soon-b">كل لحظة حلوة من ليلتنا هتلاقوها هنا، وتقدروا تشاركونا صوركم كمان.</p>
          </div>
        )}
        {(drive.uploadUrl || drive.viewUrl) && (
          <div className="album-act rv">
            {drive.uploadUrl && <a className="btn btn-gold glow" href={drive.uploadUrl} target="_blank" rel="noopener"><IconUpload /> ارفع صورك وفيديوهاتك</a>}
            {drive.viewUrl && <a className="btn btn-line" href={drive.viewUrl} target="_blank" rel="noopener">كل صور المعازيم</a>}
          </div>
        )}
      </div>
      {open >= 0 && <Lightbox items={album} index={open} onClose={() => setOpen(-1)} onGo={setOpen} />}
    </section>
  );
}
