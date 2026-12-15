import { useEffect, useRef } from 'react';

// أركان دهبي مزخرفة (نفس زخرفة الدعوة) لأي إطار
export function Corners() {
  return (<><i className="cn a" aria-hidden="true" /><i className="cn b" aria-hidden="true" /><i className="cn c" aria-hidden="true" /><i className="cn d" aria-hidden="true" /></>);
}

// زخرفة دهبي فوق عناوين الأقسام
export function Crest({ className = '' }) {
  return <img className={'crest ' + className} src="/images/sh-crest.webp" alt="" width="245" height="89" loading="lazy" aria-hidden="true" />;
}

// عنوان قسم: زخرفة + سطر صغير + عنوان كبير + سطر Script إنجليزي
export function SecHead({ eyebrow, title, script, sub, dark }) {
  return (
    <div className={'sec-hd' + (dark ? ' is-dark' : '')}>
      <Crest className="rv" />
      {script && <p className="script rv d1">{script}</p>}
      <h2 className="h2 rv d1">{title}</h2>
      {eyebrow && <p className="eyebrow rv d2">{eyebrow}</p>}
      {sub && <p className="sec-sub rv d2">{sub}</p>}
    </div>
  );
}

// ذرّات دهب خفيفة بتطلع لفوق وتلمع (كانفاس واحد، بيقف لما يبعد عن الشاشة)
export function GoldDust({ count = 38 }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const c = cv.getContext('2d');
    const D = Math.min(1.5, window.devicePixelRatio || 1);
    let W = 0, H = 0, raf = 0, on = true, last = 0;
    const ps = [];
    const size = () => {
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = Math.round(W * D); cv.height = Math.round(H * D);
    };
    size();
    for (let i = 0; i < count; i++) {
      ps.push({ x: Math.random(), y: Math.random(), r: .6 + Math.random() * 1.8, v: .006 + Math.random() * .014, sw: Math.random() * 6.28, tw: Math.random() * 6.28 });
    }
    const frame = (ts) => {
      raf = 0;
      if (!on) return;
      const dt = Math.min(.05, last ? (ts - last) / 1000 : .016); last = ts;
      c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, W, H);
      for (const p of ps) {
        p.y -= p.v * dt; p.sw += dt * .6; p.tw += dt * 2.2;
        if (p.y < -.03) { p.y = 1.03; p.x = Math.random(); }
        const x = (p.x + Math.sin(p.sw) * .01) * W, y = p.y * H;
        const a = .25 + .55 * (.5 + .5 * Math.sin(p.tw));
        const g = c.createRadialGradient(x, y, 0, x, y, p.r * 3.2);
        g.addColorStop(0, 'rgba(255, 238, 190,' + a + ')');
        g.addColorStop(.4, 'rgba(214, 178, 108,' + a * .55 + ')');
        g.addColorStop(1, 'rgba(214, 178, 108, 0)');
        c.fillStyle = g; c.beginPath(); c.arc(x, y, p.r * 3.2, 0, 6.283); c.fill();
      }
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) { last = 0; raf = requestAnimationFrame(frame); } });
    io.observe(cv);
    window.addEventListener('resize', size);
    raf = requestAnimationFrame(frame);
    return () => { on = false; cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('resize', size); };
  }, [count]);
  return <canvas ref={ref} className="dust" aria-hidden="true" />;
}
