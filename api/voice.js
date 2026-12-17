// GET /api/voice?id=.. — صوت رسالة من المعازيم
import { sql, ensureSchema, isId } from './_lib.js';

export default async function handler(req, res) {
  try {
    await ensureSchema();
    const id = new URL(req.url, 'http://x').searchParams.get('id');
    if (!isId(id)) { res.statusCode = 400; return res.end(); }
    const rows = await sql`SELECT audio, audio_type FROM items WHERE coll = 'voice' AND id = ${id} AND audio IS NOT NULL AND status <> 'rejected'`;
    if (!rows[0]) { res.statusCode = 404; return res.end(); }
    const buf = Buffer.from(rows[0].audio);
    res.statusCode = 200;
    res.setHeader('Content-Type', rows[0].audio_type || 'audio/webm');
    res.setHeader('Content-Length', buf.length);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.end(buf);
  } catch (e) {
    console.error(e);
    res.statusCode = 500; res.end();
  }
}
