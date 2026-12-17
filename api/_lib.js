// أدوات مشتركة للباك إند: الاتصال بـ Neon، الجداول، وقراءة/كتابة الحالة
import { neon } from '@neondatabase/serverless';

export const sql = neon(process.env.DATABASE_URL);
export const COLLS = ['wishes', 'advice', 'voice'];
const KV_KEYS = ['set', 'program', 'paper', 'mediaStatus'];

let schemaReady = null;
export function ensureSchema() {
  if (!schemaReady) {
    schemaReady = (async () => {
      await sql`CREATE TABLE IF NOT EXISTS kv (k text PRIMARY KEY, v jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now())`;
      await sql`CREATE TABLE IF NOT EXISTS guests (id text PRIMARY KEY, code text UNIQUE NOT NULL, data jsonb NOT NULL, rsvp jsonb, updated_at timestamptz NOT NULL DEFAULT now())`;
      await sql`CREATE TABLE IF NOT EXISTS items (coll text NOT NULL, id text NOT NULL, dev text, status text NOT NULL DEFAULT 'pending', data jsonb NOT NULL, audio bytea, audio_type text, created_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY (coll, id))`;
      await sql`CREATE TABLE IF NOT EXISTS visits (day text PRIMARY KEY, n integer NOT NULL DEFAULT 0)`;
    })().catch((e) => { schemaReady = null; throw e; });
  }
  return schemaReady;
}

// ---------- مساعدات ----------
export const str = (v, max) => (typeof v === 'string' ? v : v == null ? '' : String(v)).slice(0, max);
export const num = (v, lo, hi) => { const n = Math.round(Number(v)); return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : lo; };
export const isId = (v) => typeof v === 'string' && /^[\w-]{1,64}$/.test(v);

export async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  const chunks = []; let size = 0;
  for await (const c of req) { size += c.length; if (size > 4_000_000) throw Object.assign(new Error('too large'), { status: 413 }); chunks.push(c); }
  const t = Buffer.concat(chunks).toString('utf8');
  return t ? JSON.parse(t) : {};
}

export function send(res, status, obj) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(obj));
}

export async function getKV() {
  const rows = await sql`SELECT k, v FROM kv WHERE k = ANY(${KV_KEYS})`;
  const o = {}; rows.forEach((r) => { o[r.k] = r.v; }); return o;
}

// ---------- صور وفيديوهات الدرايف (قراءة فقط، الملفات فاضلة على الدرايف) ----------
let driveCache = { t: 0, files: [] };
export async function driveFiles() {
  const folder = process.env.DRIVE_FOLDER_ID, key = process.env.DRIVE_API_KEY;
  if (!folder || !key) return [];
  if (Date.now() - driveCache.t < 60_000) return driveCache.files;
  const q = `'${folder}' in parents and trashed = false and (mimeType contains 'image/' or mimeType contains 'video/')`;
  const files = []; let pageToken = '';
  try {
    for (let i = 0; i < 5; i++) {
      const p = new URLSearchParams({ q, key, pageSize: '1000', orderBy: 'createdTime desc', fields: 'nextPageToken,files(id,name,mimeType,createdTime,imageMediaMetadata(width,height),videoMediaMetadata(width,height))', supportsAllDrives: 'true', includeItemsFromAllDrives: 'true' });
      if (pageToken) p.set('pageToken', pageToken);
      const r = await fetch('https://www.googleapis.com/drive/v3/files?' + p);
      if (!r.ok) throw new Error('drive ' + r.status);
      const j = await r.json();
      (j.files || []).forEach((f) => {
        const md = f.imageMediaMetadata || f.videoMediaMetadata || {};
        files.push({ id: f.id, kind: (f.mimeType || '').startsWith('video/') ? 'video' : 'image', name: f.name, at: Date.parse(f.createdTime) || 0, w: md.width || 0, h: md.height || 0 });
      });
      if (!j.nextPageToken) break; pageToken = j.nextPageToken;
    }
    driveCache = { t: Date.now(), files };
  } catch (e) { /* لو الدرايف وقع نرجّع آخر نسخة */ }
  return driveCache.files;
}
export function driveInfo() {
  const folder = process.env.DRIVE_FOLDER_ID || '';
  return { folder, upload: process.env.DRIVE_UPLOAD_URL || (folder ? 'https://drive.google.com/drive/folders/' + folder : '') };
}

// عناصر المعازيم (أمنيات/نصايح/رسايل صوتية) للعرض
export function itemOut(r, dev, admin) {
  const o = Object.assign({}, r.data, { id: r.id, status: r.status, at: r.data.at || Date.parse(r.created_at) });
  if (dev && r.dev === dev) o.mine = true;
  if (r.coll === 'voice') o.hasAudio = !!r.has_audio;
  if (admin) o.dev = undefined;
  return o;
}
