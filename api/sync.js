// POST /api/sync {dev, ops} — أفعال الضيوف: الرد على الدعوة، أمنية/نصيحة/رسالة صوتية، زيارة
import { sql, ensureSchema, getKV, readBody, send, str, num, isId } from './_lib.js';

const ALLOWED_AUDIO = /^audio\/(webm|ogg|mp4|mpeg|aac|wav|x-m4a)(;.*)?$/;

export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'method' });
  try {
    await ensureSchema();
    const body = await readBody(req);
    const dev = str(body.dev, 64);
    const ops = Array.isArray(body.ops) ? body.ops.slice(0, 20) : [];
    const kv = await getKV();
    const pub = !!(kv.set && kv.set.autoPublish);
    const results = [];
    for (const op of ops) {
      if (op.t === 'visit') {
        const day = /^\d{4}-\d{2}-\d{2}$/.test(op.day) ? op.day : new Date().toISOString().slice(0, 10);
        await sql`INSERT INTO visits (day, n) VALUES (${day}, 1) ON CONFLICT (day) DO UPDATE SET n = visits.n + 1`;
        results.push('ok');
      } else if (op.t === 'rsvp') {
        const code = str(op.code, 32);
        const rows = await sql`SELECT data, rsvp FROM guests WHERE code = ${code}`;
        if (!rows[0]) { results.push('no-guest'); continue; }
        const seats = num(rows[0].data.seats, 1, 50), r = op.rsvp || {}, now = Date.now();
        const old = rows[0].rsvp;
        const rsvp = { status: r.status === 'no' ? 'no' : 'yes', count: r.status === 'no' ? 0 : num(r.count, 1, seats), note: str(r.note, 300), at: old && old.at ? old.at : now, upd: now };
        await sql`UPDATE guests SET rsvp = ${JSON.stringify(rsvp)}::jsonb, updated_at = now() WHERE code = ${code}`;
        results.push('ok');
      } else if (op.t === 'add') {
        const coll = op.coll, it = op.item || {};
        if (!['wishes', 'advice', 'voice'].includes(coll) || !isId(it.id) || !dev) { results.push('bad'); continue; }
        const recent = await sql`SELECT count(*)::int AS n FROM items WHERE dev = ${dev} AND created_at > now() - interval '1 hour'`;
        if (recent[0].n >= 30) { results.push('rate'); continue; }
        let data, audio = null, type = null;
        if (coll === 'wishes') data = { name: str(it.name, 40) || 'ضيف', kind: str(it.kind, 20) || 'تهنئة', text: str(it.text, 400), at: Date.now() };
        else if (coll === 'advice') data = { name: str(it.name, 40) || 'ضيف', years: num(it.years, 0, 90), text: str(it.text, 400), at: Date.now() };
        else {
          data = { name: str(it.name, 40) || 'ضيف', dur: num(it.dur, 0, 600), at: Date.now() };
          if (typeof op.audio === 'string' && op.audio.length < 3_800_000) {
            const m = /^data:([^;,]+(?:;[^,]*)?);base64,(.+)$/.exec(op.audio);
            if (m && ALLOWED_AUDIO.test(m[1])) { audio = Buffer.from(m[2], 'base64'); type = m[1].split(';')[0]; }
          }
        }
        if (coll !== 'voice' && !data.text) { results.push('empty'); continue; }
        await sql`INSERT INTO items (coll, id, dev, status, data, audio, audio_type) VALUES (${coll}, ${it.id}, ${dev}, ${pub ? 'approved' : 'pending'}, ${JSON.stringify(data)}::jsonb, ${audio}, ${type}) ON CONFLICT (coll, id) DO NOTHING`;
        results.push('ok');
      } else results.push('unknown');
    }
    send(res, 200, { ok: true, results });
  } catch (e) {
    console.error(e);
    send(res, e.status || 500, { error: 'server' });
  }
}
