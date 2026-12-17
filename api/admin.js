// POST /api/admin {pin, ops} — لوحة العروسين: كل البيانات + التعديل
import crypto from 'node:crypto';
import { sql, ensureSchema, getKV, driveFiles, driveInfo, itemOut, readBody, send, str, num, isId, COLLS } from './_lib.js';

const KV_OK = ['set', 'program', 'paper', 'mediaStatus'];
const tries = new Map(); // محاولات الدخول لكل IP (حماية بسيطة من التخمين)

function pinOk(pin) {
  const real = process.env.ADMIN_PIN || '';
  if (!real || typeof pin !== 'string') return false;
  const a = crypto.createHash('sha256').update(pin).digest(), b = crypto.createHash('sha256').update(real).digest();
  return crypto.timingSafeEqual(a, b);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'method' });
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'x';
  const t = tries.get(ip) || { n: 0, at: 0 };
  if (t.n >= 8 && Date.now() - t.at < 10 * 60_000) return send(res, 429, { error: 'wait' });
  try {
    const body = await readBody(req);
    if (!pinOk(body.pin)) { tries.set(ip, { n: t.n + 1, at: Date.now() }); return send(res, 401, { error: 'pin' }); }
    tries.delete(ip);
    await ensureSchema();
    const ops = Array.isArray(body.ops) ? body.ops.slice(0, 500) : [];
    for (const op of ops) {
      if (op.t === 'kv' && KV_OK.includes(op.k)) {
        const v = JSON.stringify(op.v ?? null);
        if (v.length > 3_000_000) continue;
        await sql`INSERT INTO kv (k, v, updated_at) VALUES (${op.k}, ${v}::jsonb, now()) ON CONFLICT (k) DO UPDATE SET v = EXCLUDED.v, updated_at = now()`;
      } else if (op.t === 'guest' && op.g && isId(op.g.id)) {
        const g = op.g, code = str(g.code, 32);
        if (!code) continue;
        const data = { name: str(g.name, 120), seats: num(g.seats, 1, 50), grp: str(g.grp, 60), phone: str(g.phone, 30) };
        const rsvp = g.rsvp ? JSON.stringify(g.rsvp) : null;
        await sql`INSERT INTO guests (id, code, data, rsvp, updated_at) VALUES (${g.id}, ${code}, ${JSON.stringify(data)}::jsonb, ${rsvp}::jsonb, now())
                  ON CONFLICT (id) DO UPDATE SET code = EXCLUDED.code, data = EXCLUDED.data, rsvp = EXCLUDED.rsvp, updated_at = now()`;
      } else if (op.t === 'delGuest' && isId(op.id)) {
        await sql`DELETE FROM guests WHERE id = ${op.id}`;
      } else if (op.t === 'item' && COLLS.includes(op.coll) && op.item && isId(op.item.id)) {
        const it = Object.assign({}, op.item);
        const status = ['approved', 'pending', 'rejected'].includes(it.status) ? it.status : 'pending';
        ['id', 'status', 'mine', 'dev', 'hasAudio'].forEach((k) => delete it[k]);
        const data = JSON.stringify(it);
        if (data.length > 20_000) continue;
        await sql`INSERT INTO items (coll, id, status, data) VALUES (${op.coll}, ${op.item.id}, ${status}, ${data}::jsonb)
                  ON CONFLICT (coll, id) DO UPDATE SET status = EXCLUDED.status, data = EXCLUDED.data`;
      } else if (op.t === 'delItem' && COLLS.includes(op.coll) && isId(op.id)) {
        await sql`DELETE FROM items WHERE coll = ${op.coll} AND id = ${op.id}`;
      }
    }
    // الحالة الكاملة للوحة
    const [kv, rows, guests, visits, files] = await Promise.all([
      getKV(),
      sql`SELECT coll, id, dev, status, data, created_at, (audio IS NOT NULL) AS has_audio FROM items ORDER BY created_at DESC LIMIT 5000`,
      sql`SELECT id, code, data, rsvp FROM guests ORDER BY updated_at`,
      sql`SELECT day, n FROM visits ORDER BY day DESC LIMIT 400`,
      driveFiles(),
    ]);
    const out = { set: kv.set || null, program: kv.program || null, paper: kv.paper || null, mediaStatus: kv.mediaStatus || {}, drive: driveInfo(), media: files };
    COLLS.forEach((c) => { out[c] = rows.filter((r) => r.coll === c).map((r) => itemOut(r, null, true)); });
    out.guests = guests.map((g) => Object.assign({}, g.data, { id: g.id, code: g.code, rsvp: g.rsvp || null }));
    out.visits = Object.fromEntries(visits.map((v) => [v.day, v.n]));
    send(res, 200, { ok: true, state: out });
  } catch (e) {
    console.error(e);
    send(res, e.status || 500, { error: 'server' });
  }
}
