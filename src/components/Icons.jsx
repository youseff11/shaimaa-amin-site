// أيقونات خطية رفيعة (SVG) بنفس لغة الدعوة
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

export const IconEnvelope = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><rect x="3" y="5.5" width="18" height="13" rx="1.5" /><path d="M3.5 6.5 12 13l8.5-6.5" /></svg>
);
export const IconCalendar = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><rect x="3.5" y="5" width="17" height="15.5" rx="2" /><path d="M3.5 9.5h17M8 3v4M16 3v4M12 12.5v5M9.5 15h5" /></svg>
);
export const IconPin = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z" /><circle cx="12" cy="10" r="2.4" /></svg>
);
export const IconCamera = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M4 8h3l1.6-2.2h6.8L17 8h3v11H4z" /><circle cx="12" cy="13.2" r="3.4" /></svg>
);
export const IconPlay = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M10 8.6v6.8l5.4-3.4z" fill="currentColor" stroke="none" /></svg>
);
export const IconLive = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" /><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14" /></svg>
);
export const IconUpload = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M4.5 15v4.5h15V15" /></svg>
);
export const IconClose = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const IconChevron = ({ dir = 'left', ...p }) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>{dir === 'left' ? <path d="M14.5 6 8.5 12l6 6" /> : <path d="M9.5 6l6 6-6 6" />}</svg>
);
export const IconMenu = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);
export const IconFolder = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M3.5 7.5A1.5 1.5 0 0 1 5 6h4l2 2h8a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z" /></svg>
);
