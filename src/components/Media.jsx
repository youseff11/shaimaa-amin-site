import { useState } from 'react';
import { site, videos, live } from '../data.js';
import { IconPlay, IconLive } from './Icons.jsx';

// بيطلّع رقم فيديو يوتيوب من أي شكل لينك (watch / youtu.be / shorts / live / embed)
export function ytId(url = '') {
  const m = String(url).match(/(?:youtu\.be\/|v=|\/shorts\/|\/live\/|\/embed\/)([\w-]{11})/);
  return m ? m[1] : '';
}

// الفيديو مش بيتحمّل غير لما الضيف يدوس (عشان الصفحة تفضل خفيفة)
function YouTube({ url, title }) {
  const id = ytId(url);
  const [play, setPlay] = useState(false);
  if (!id) return null;
  return (
    <div className="yt">
      {play ? (
        <iframe src={'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1'} title={title || 'فيديو'}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      ) : (
        <button type="button" className="yt-poster" onClick={() => setPlay(true)} aria-label={'تشغيل ' + (title || 'الفيديو')}>
          <img src={'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'} alt="" loading="lazy" />
          <span className="yt-play"><IconPlay /></span>
        </button>
      )}
    </div>
  );
}

export default function Media() {
  const liveId = ytId(live.url);
  const list = videos.filter((v) => ytId(v.url));
  return (
    <section className="sec alt media" id="media">
      <div className="wrap">
        <div className="sec-hd">
          <p className="eyebrow rv">شاركونا الليلة من أي مكان</p>
          <h2 className="h2 rv d1">البث المباشر والفيديو</h2>
        </div>
        <div className="media-grid">
          <article className="mcard rv">
            <p className="mcard-k"><IconLive /> البث المباشر</p>
            {liveId ? (
              <YouTube url={live.url} title="البث المباشر" />
            ) : (
              <div className="mcard-soon">
                <p className="mcard-h">على الهواء يوم الفرح</p>
                <p className="mcard-b">{site.dayName} {site.dateText} · {site.timeText}<br />رابط البث هيظهر هنا قبل الحفل.</p>
              </div>
            )}
          </article>
          {list.length ? list.map((v) => (
            <article className="mcard rv" key={v.url}>
              <p className="mcard-k"><IconPlay /> {v.title || 'فيديو'}</p>
              <YouTube url={v.url} title={v.title} />
            </article>
          )) : (
            <article className="mcard rv d1">
              <p className="mcard-k"><IconPlay /> فيلم الفرح</p>
              <div className="mcard-soon">
                <p className="mcard-h">قريبًا</p>
                <p className="mcard-b">فيلم الليلة وأجمل لقطاتها هتنزل هنا بعد الفرح.</p>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
