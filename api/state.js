// GET /api/state?dev=..&code=.. — اللي أي زائر محتاجه: الإعدادات، المدعوّ صاحب اللينك، والمنشور
import { sql, ensureSchema, getKV, driveFiles, driveInfo, itemOut, send, COLLS } from './_lib.js';

export default async function handler(req, res) {
  try {
    await ensureSchema();
    const url = new URL(req.url, 'http://x');
    const dev = (url.searchParams.get('dev') || '').slice(0, 64);
    const code = (url.searchParams.get('code') || '').slice(0, 32);
    const [kv, rows, guestRows, files] = await Promise.all([
      getKV(),
      sql`SELECT coll, id, dev, status, data, created_at, (audio IS NOT NULL) AS has_audio FROM items WHERE status = 'approved' OR (dev = ${dev} AND ${dev} <> '' AND status <> 'rejected') ORDER BY created_at DESC LIMIT 2000`,
      code ? sql`SELECT id, code, data, rsvp FROM guests WHERE code = ${code}` : Promise.resolve([]),
      driveFiles(),
    ]);
    const out = { set: kv.set || null, program: kv.program || null, paper: kv.paper || null, mediaStatus: kv.mediaStatus || {}, drive: driveInfo(), media: files };
    COLLS.forEach((c) => { out[c] = rows.filter((r) => r.coll === c).map((r) => itemOut(r, dev, false)); });
    const g = guestRows[0];
    out.guest = g ? Object.assign({}, g.data, { id: g.id, code: g.code, rsvp: g.rsvp || null }) : null;
    send(res, 200, { state: out });
  } catch (e) {
    console.error(e);
    send(res, e.status || 500, { error: 'server' });
  }
}
