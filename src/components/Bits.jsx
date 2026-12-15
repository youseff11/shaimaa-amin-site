import { site } from '../data.js';
import { IconEnvelope } from './Icons.jsx';

// شريط الدعوة: اللوحة الدهبي + زرار يفتح الدعوة على بهجة
export function InviteBand() {
  return (
    <section className="band" id="invitation">
      <div className="wrap band-in">
        <div className="band-art rv" aria-hidden="true">
          <div className="frame">
            <div className="frame-art" />
            <p className="frame-names">{site.names}</p>
          </div>
        </div>
        <div className="band-txt">
          <p className="eyebrow rv">دعوتنا ليكم</p>
          <h2 className="h2 rv d1">شاركونا فرحتنا</h2>
          <p className="body rv d2">كل تفاصيل الليلة، الموعد والمكان وتأكيد الحضور، موجودة في الدعوة.</p>
          <div className="rv d3">
            <a className="btn btn-gold btn-lg glow" href={site.invitationUrl} target="_blank" rel="noopener"><IconEnvelope /> افتح الدعوة</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <p className="foot-k">With Love &amp; Gratitude</p>
        <p className="foot-n gold-text">{site.names}</p>
        <p className="foot-d"><span>{site.dateText}</span></p>
        <a className="foot-by" href="https://www.bahja-invitations.com/" target="_blank" rel="noopener">صُمّمت بحب على <b>Bahja</b></a>
      </div>
    </footer>
  );
}
