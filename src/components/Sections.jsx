import { useEffect, useRef, useState } from 'react';
import { site, ayah, invite, program, thanks } from '../data.js';
import { IconEnvelope, IconPin } from './Icons.jsx';

// أول كلمة وآخر كلمة لازقين في القوسين عشان القوس مايقعش لوحده في سطر
function ayahLines() {
  const w = ayah.text.split(' ');
  const first = w.shift(), last = w.pop();
  return (<><span className="nw"><span className="br">﴿</span>{first}</span> {w.join(' ')} <span className="nw">{last}<span className="br">﴾</span></span></>);
}

export function Ayah() {
  return (
    <section className="sec alt ayah" id="ayah">
      <div className="wrap narrow">
        <img className="crest rv" src="/images/sh-crest.webp" alt="" width="245" height="89" loading="lazy" />
        <p className="ayah-b rv d1">{ayah.basmala}</p>
        <p className="ayah-t rv d2">{ayahLines()}</p>
        <p className="ayah-r rv d3">{ayah.ref}</p>
      </div>
    </section>
  );
}

export function Invite() {
  return (
    <section className="sec invite" id="invite">
      <div className="wrap split">
        <div className="inv-pic rv" aria-hidden="true" />
        <div className="inv-card rv d1">
          <i className="co a" /><i className="co b" /><i className="co c" /><i className="co d" />
          <div className="seal" aria-hidden="true"><span>{site.monogram[0]}</span><em>&amp;</em><span>{site.monogram[1]}</span></div>
          <p className="eyebrow">دعوة خاصة</p>
          <h2 className="h2">{invite.title}</h2>
          <p className="body">{invite.body}</p>
          <p className="inv-note">{invite.note}</p>
          <p className="sign gold-text">{site.names}</p>
          <a className="btn btn-gold glow" href={site.invitationUrl} target="_blank" rel="noopener"><IconEnvelope /> افتح الدعوة التفاعلية</a>
        </div>
      </div>
    </section>
  );
}

// البرنامج: الفقرة المنوّرة بتمشي لوحدها، واللمس بيختار فقرة
export function Program() {
  const [idx, setIdx] = useState(0);
  const [seen, setSeen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setTimeout(() => setIdx((i) => (i + 1) % program.length), 2600);
    return () => clearTimeout(id);
  }, [seen, idx]);
  return (
    <section className="sec program" id="program" ref={ref}>
      <div className="wrap split rev">
        <div className="prog-pic rv" aria-hidden="true" />
        <div className="prog-txt">
          <p className="eyebrow rv">فقرات ليلتنا</p>
          <h2 className="h2 rv d1">برنامج الحفل</h2>
          <ol className="tl">
            {program.map((p, i) => (
              <li key={p.n} className={'tl-it rv' + (i === idx ? ' on' : '')} style={{ transitionDelay: (0.08 * i) + 's' }}>
                <button type="button" onClick={() => setIdx(i)}>
                  <span className="tl-n">{p.n}</span>
                  <span className="tl-t">{p.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Place() {
  return (
    <section className="sec alt place" id="place">
      <div className="wrap split">
        <div className="place-pic rv" aria-hidden="true" />
        <div className="place-txt">
          <p className="eyebrow rv">بانتظاركم في</p>
          <h2 className="h2 rv d1">مكان الحفل</h2>
          <p className="place-v rv d2">{site.venue}</p>
          <p className="place-a rv d2">{site.address}</p>
          <div className="rv d3">
            <a className="btn btn-gold glow" href={site.mapUrl} target="_blank" rel="noopener"><IconPin /> افتح الموقع على خرائط Google</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Rsvp() {
  return (
    <section className="sec rsvp" id="rsvp">
      <div className="wrap narrow">
        <div className="rsvp-card rv">
          <p className="eyebrow">تأكيد الحضور</p>
          <h2 className="h2">هل ستشرفوننا؟</h2>
          <p className="body">يسعدنا تأكيد حضوركم لنستقبلكم بما يليق بكم. التأكيد من داخل الدعوة، وكل ضيف ليه رابط خاص باسمه.</p>
          <a className="btn btn-gold glow" href={site.invitationUrl} target="_blank" rel="noopener"><IconEnvelope /> أكّد حضورك من الدعوة</a>
        </div>
      </div>
    </section>
  );
}

export function Thanks() {
  return (
    <section className="sec thanks" id="thanks">
      <div className="wrap narrow">
        <div className="letter rv">
          <div className="letter-in">
            <p className="eyebrow">شكر وامتنان</p>
            <h2 className="letter-h">{thanks.title}</h2>
            <p className="letter-b">{thanks.body}</p>
            <p className="letter-s gold-text">{site.names}</p>
          </div>
          <div className="letter-seal" aria-hidden="true">{site.monogram[0]} {site.monogram[1]}</div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="foot-bg" aria-hidden="true" />
      <div className="wrap foot-in">
        <p className="foot-k rv">With Love &amp; Gratitude</p>
        <p className="foot-n gold-text rv d1">{site.names}</p>
        <p className="foot-d rv d2"><span>{site.dateText}</span></p>
        <p className="foot-t rv d2">شكرًا لأنكم جزء من حكايتنا .. في انتظاركم لتكتمل فرحتنا</p>
        <a className="foot-by" href="https://www.bahja-invitations.com/" target="_blank" rel="noopener">صُمّمت بحب على <b>Bahja</b></a>
      </div>
    </footer>
  );
}
