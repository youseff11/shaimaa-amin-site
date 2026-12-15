import { useState } from 'react';
import { site, film, videos, live } from '../data.js';
import { IconPlay, IconLive } from './Icons.jsx';
import { SecHead, Corners } from './Ornaments.jsx';

// بيطلّع رقم فيديو يوتيوب من أي شكل لينك (watch / youtu.be / shorts / live / embed)
export function ytId(url = '') {
  const m = String(url).match(/(?:youtu\.be\/|v=|\/shorts\/|\/live\/|\/embed\/)([\w-]{11})/);
  return m ? m[1] : '';
}

// الفيديو مش بيتحمّل غير لما الضيف يدوس (عشان الصفحة تفضل خفيفة)
function YouTube({ url, title, big }) {
  const id = ytId(url);
  const [play, setPlay] = useState(false);
  if (!id) return null;
  return (
    <div className={'yt' + (big ? ' yt-big' : '')}>
      {play ? (
        <iframe src={'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1'} title={title || 'فيديو'}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      ) : (
        <button type="button" className="yt-poster" onClick={() => setPlay(true)} aria-label={'تشغيل ' + (title || 'الفيديو')}>
          <img src={'https://i.ytimg.com/vi/' + id + '/' + (big ? 'maxresdefault' : 'hqdefault') + '.jpg'} alt="" loading="lazy"
            onError={(e) => { e.currentTarget.src = 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'; }} />
          <span className="yt-play"><IconPlay /></span>
        </button>
      )}
    </div>
  );
}

export default function Media() {
  const hasFilm = !!ytId(film.url);
  const hasLive = !!ytId(live.url);
  const extra = videos.filter((v) => ytId(v.url));
  return (
    <section className="sec dark media" id="film">
      <div className="dark-bg" aria-hidden="true" />
      <div className="wrap">
        <SecHead dark script="Our Wedding Film" title={film.title || 'فيلم الفرح'} eyebrow="ليلة العمر" />

        <div className="film rv d1">
          <Corners />
          {hasFilm ? <YouTube url={film.url} title={film.title} big /> : (
            <div className="film-soon">
              <div className="film-soon-in">
                <span className="soon-ic light"><IconPlay /></span>
                <p className="film-h">قريبًا</p>
                <p className="film-b">فيلم ليلتنا وأجمل لقطاتها هينزل هنا بعد الفرح.</p>
              </div>
            </div>
          )}
        </div>

        <div className="media-row">
          <article className="mcard rv">
            <p className="mcard-k"><IconLive /> البث المباشر</p>
            {hasLive ? <YouTube url={live.url} title="البث المباشر" /> : (
              <div className="mcard-soon">
                <p className="mcard-h">على الهواء يوم الفرح</p>
                <p className="mcard-b">{site.dateLong} · الساعة 7 مساءً<br />لينك البث هيظهر هنا قبل الحفل.</p>
              </div>
            )}
          </article>
          {extra.map((v) => (
            <article className="mcard rv" key={v.url}>
              <p className="mcard-k"><IconPlay /> {v.title || 'فيديو'}</p>
              <YouTube url={v.url} title={v.title} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
