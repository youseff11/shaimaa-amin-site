import { useCallback, useEffect, useRef, useState } from 'react';
import { drive } from '../data.js';
import { IconCamera, IconUpload, IconClose, IconChevron, IconPlay, IconFolder } from './Icons.jsx';

const folderUrl = (id) => 'https://drive.google.com/drive/folders/' + id;
const thumb = (id, w) => 'https://drive.google.com/thumbnail?id=' + id + '&sz=w' + w;
const isVideo = (f) => (f.mimeType || '').startsWith('video/');

// قراءة الفولدر من Google Drive API (فرونت بس، بمفتاح API متقيّد على الدومين)
async function listFolder({ folderId, apiKey }) {
  const q = "'" + folderId + "' in parents and trashed = false and (mimeType contains 'image/' or mimeType contains 'video/')";
  const params = new URLSearchParams({
    q, key: apiKey, pageSize: '200', orderBy: 'createdTime desc',
    fields: 'files(id,name,mimeType,createdTime)',
    supportsAllDrives: 'true', includeItemsFromAllDrives: 'true',
  });
  const r = await fetch('https://www.googleapis.com/drive/v3/files?' + params.toString());
  if (!r.ok) throw new Error('drive ' + r.status);
  const j = await r.json();
  return j.files || [];
}

function Lightbox({ items, index, onClose, onGo }) {
  const sx = useRef(null);
  const it = items[index];
  const go = useCallback((d) => onGo((index + d + items.length) % items.length), [index, items.length, onGo]);
  useEffect(() => {
    const k = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') go(1);   // الموقع عربي: الشمال = اللي بعده
      if (e.key === 'ArrowRight') go(-1);
    };
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [go, onClose]);
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label="عرض" onClick={onClose}
      onTouchStart={(e) => { sx.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { if (sx.current === null) return; const dx = e.changedTouches[0].clientX - sx.current; sx.current = null; if (Math.abs(dx) > 50) go(dx > 0 ? 1 : -1); }}>
      <button className="lb-x" type="button" aria-label="قفل" onClick={onClose}><IconClose /></button>
      {items.length > 1 && <button className="lb-n prev" type="button" aria-label="السابق" onClick={(e) => { e.stopPropagation(); go(-1); }}><IconChevron dir="right" /></button>}
      <figure className="lb-fig" onClick={(e) => e.stopPropagation()}>
        {isVideo(it)
          ? <iframe className="lb-vid" src={'https://drive.google.com/file/d/' + it.id + '/preview'} title={it.name || 'فيديو'} allow="autoplay; fullscreen" allowFullScreen />
          : <img src={thumb(it.id, 2000)} alt={it.name || ''} />}
      </figure>
      {items.length > 1 && <button className="lb-n next" type="button" aria-label="التالي" onClick={(e) => { e.stopPropagation(); go(1); }}><IconChevron dir="left" /></button>}
      <p className="lb-c">{index + 1} / {items.length}</p>
    </div>
  );
}

export default function Gallery() {
  const { folderId, apiKey } = drive;
  const [files, setFiles] = useState(null);      // null = لسه بيحمّل
  const [failed, setFailed] = useState(false);
  const [show, setShow] = useState(24);
  const [open, setOpen] = useState(-1);
  const upload = drive.uploadUrl || (folderId ? folderUrl(folderId) : '');

  useEffect(() => {
    if (!folderId || !apiKey) return undefined;
    let alive = true;
    const load = () => {
      if (document.visibilityState === 'hidden') return;
      listFolder({ folderId, apiKey })
        .then((f) => { if (alive) { setFiles(f); setFailed(false); } })
        .catch(() => { if (alive) setFailed(true); });
    };
    load();
    const id = setInterval(load, Math.max(20, drive.refreshSeconds || 60) * 1000);
    document.addEventListener('visibilitychange', load);
    return () => { alive = false; clearInterval(id); document.removeEventListener('visibilitychange', load); };
  }, [folderId, apiKey]);

  const live = folderId && apiKey && !failed;
  const embed = folderId && (!apiKey || failed);
  const list = files || [];
  const nImg = list.filter((f) => !isVideo(f)).length;
  const nVid = list.length - nImg;

  return (
    <section className="sec gallery" id="gallery">
      <div className="wrap">
        <div className="sec-hd">
          <p className="eyebrow rv">لحظاتنا بعيونكم</p>
          <h2 className="h2 rv d1">صور وفيديوهات المعازيم</h2>
          <p className="sec-sub rv d2">صوّروا وارفعوا .. كل صورة بتترفع بتظهر هنا لوحدها.</p>
        </div>

        {live && files === null && <div className="grid-skel" aria-hidden="true">{Array.from({ length: 8 }).map((_, i) => <i key={i} />)}</div>}

        {live && files !== null && list.length > 0 && (
          <>
            <p className="g-count rv">{nImg} صورة{nVid ? ' · ' + nVid + ' فيديو' : ''}</p>
            <div className="grid">
              {list.slice(0, show).map((f, i) => (
                <button type="button" className="grid-it" key={f.id} onClick={() => setOpen(i)} aria-label={isVideo(f) ? 'تشغيل فيديو' : 'عرض صورة'}>
                  <img src={thumb(f.id, 700)} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" />
                  {isVideo(f) && <span className="g-play"><IconPlay /></span>}
                </button>
              ))}
            </div>
            {list.length > show && <div className="g-more"><button type="button" className="btn btn-line" onClick={() => setShow(show + 24)}>عرض المزيد</button></div>}
          </>
        )}

        {embed && (
          <div className="g-embed rv">
            <iframe src={'https://drive.google.com/embeddedfolderview?id=' + folderId + '#grid'} title="صور المعازيم على Google Drive" loading="lazy" />
          </div>
        )}

        {(!folderId || (live && files !== null && list.length === 0)) && (
          <div className="soon rv d2">
            <span className="soon-ic"><IconCamera /></span>
            <p className="soon-h">أول صورة هتكون صورتك</p>
            <p className="soon-b">الصور والفيديوهات اللي المعازيم بيرفعوها هتظهر هنا أول بأول.</p>
          </div>
        )}

        {upload && (
          <div className="g-act rv">
            <a className="btn btn-gold btn-lg glow" href={upload} target="_blank" rel="noopener"><IconUpload /> ارفع صورك وفيديوهاتك</a>
            {folderId && <a className="btn btn-line" href={folderUrl(folderId)} target="_blank" rel="noopener"><IconFolder /> افتح الفولدر كله</a>}
          </div>
        )}
      </div>
      {open >= 0 && list[open] && <Lightbox items={list.slice(0, show)} index={open} onClose={() => setOpen(-1)} onGo={setOpen} />}
    </section>
  );
}
