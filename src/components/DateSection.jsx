import { useEffect, useState } from 'react';
import { site } from '../data.js';
import { IconCalendar } from './Icons.jsx';

function left(target) {
  const ms = Math.max(0, new Date(target).getTime() - Date.now());
  const s = Math.floor(ms / 1000);
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60, done: ms === 0 };
}

function calendarUrl() {
  const start = new Date(site.date);
  const end = new Date(start.getTime() + 5 * 3600 * 1000);
  const f = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const q = new URLSearchParams({ action: 'TEMPLATE', text: 'زفاف ' + site.names, dates: f(start) + '/' + f(end), location: site.venue + '، ' + site.address, details: site.invitationUrl });
  return 'https://calendar.google.com/calendar/render?' + q.toString();
}

const pad = (n) => String(n).padStart(2, '0');

export default function DateSection() {
  const [t, setT] = useState(() => left(site.date));
  useEffect(() => { const id = setInterval(() => setT(left(site.date)), 1000); return () => clearInterval(id); }, []);
  const day = site.dateText.split('.')[0];
  const year = site.dateText.split('.')[2];
  return (
    <section className="sec alt date" id="date">
      <div className="wrap split">
        <div className="date-pic rv" aria-hidden="true">
          <div className="date-oval">
            <p className="date-day">{site.dayName}</p>
            <p className="date-num">{day}</p>
            <p className="date-my">{site.monthName} <i /> {year}</p>
            <p className="date-time">{site.timeText}</p>
          </div>
        </div>
        <div className="date-txt">
          <p className="eyebrow rv">في انتظاركم</p>
          <h2 className="h2 rv d1">نعد اللحظات حتى نلتقي</h2>
          {t.done ? (
            <p className="lead rv d2">اليوم يوم الفرح</p>
          ) : (
            <div className="cd rv d2" role="timer" aria-label="العد التنازلي">
              {[['يوم', t.d], ['ساعة', t.h], ['دقيقة', t.m], ['ثانية', t.s]].map(([l, v]) => (
                <div className="cd-box" key={l}><b>{l === 'يوم' ? v : pad(v)}</b><span>{l}</span></div>
              ))}
            </div>
          )}
          <p className="date-line rv d3">{site.dayName} {day} {site.monthName} {year} · {site.timeText}</p>
          <div className="rv d3">
            <a className="btn btn-gold glow" href={calendarUrl()} target="_blank" rel="noopener"><IconCalendar /> أضف الموعد للتقويم</a>
          </div>
        </div>
      </div>
    </section>
  );
}
