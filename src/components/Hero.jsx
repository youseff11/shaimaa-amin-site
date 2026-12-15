import { site } from '../data.js';
import { IconEnvelope } from './Icons.jsx';

// اللوحة: نفس برواز الدعوة الدهبي، وجوّاه رسمة العروسين والأسامي
export function FrameArt({ className = '' }) {
  return (
    <div className={'frame ' + className} role="img" aria-label={'لوحة ' + site.names}>
      <div className="frame-art" />
      <p className="frame-names">{site.names}</p>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true" />
      <div className="wrap hero-in">
        <div className="hero-txt">
          <p className="kick rv">THE ROYAL WEDDING</p>
          <h1 className="hero-names gold-text rv d1">{site.names}</h1>
          <p className="hero-date rv d2"><span>{site.dateText}</span></p>
          <p className="hero-tag rv d2">{site.tagline}</p>
          <p className="hero-sub rv d3">بكل الحب ندعوكم لمشاركتنا فرحتنا، {site.dayName} {site.dateText.split('.')[0]} {site.monthName}، {site.venue} – الخانكة.</p>
          <div className="hero-act rv d3">
            <a className="btn btn-gold glow" href={site.invitationUrl} target="_blank" rel="noopener"><IconEnvelope /> افتح الدعوة</a>
            <a className="btn btn-line" href="#date">تفاصيل الحفل</a>
          </div>
        </div>
        <div className="hero-art rv d1">
          <FrameArt />
        </div>
      </div>
      <a className="hero-cue" href="#ayah" aria-label="انزل"><i /></a>
    </section>
  );
}
