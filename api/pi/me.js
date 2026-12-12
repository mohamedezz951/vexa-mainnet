// Vercel Serverless Function — verifies a Pi access token server-side.
// Route: POST /api/pi/me   body: { accessToken }
// Env: PI_API_KEY (server-side only; never exposed to the client)
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const key = String(process.env.PI_API_KEY || '').replace(/[^\x20-\x7E]/g, '').trim();
  if (!key) {
    return res.status(503).json({ error: 'not_configured', message: 'PI_API_KEY is not set on this deployment' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body || '{}'); } catch (e) { body = {}; }
  }
  const token = body && body.accessToken;
  if (!token || typeof token !== 'string') {
    return res.status(400).json({ error: 'Missing accessToken' });
  }

  const attempts = [
    { Authorization: 'Key ' + key, 'X-Access-Token': token },
    { Authorization: 'Bearer ' + token, 'X-Api-Key': key }
  ];

  let last = { status: 0, message: '' };
  for (const headers of attempts) {
    try {
      const r = await fetch('https://api.minepi.com/v2/me', { headers });
      const text = await r.text();
      let data = null;
      try { data = JSON.parse(text); } catch (e) {}
      if (r.ok && data && data.uid) {
        return res.status(200).json({ uid: String(data.uid), username: data.username || '' });
      }
      last = { status: r.status, message: (data && (data.message || data.error)) || String(text).slice(0, 200) };
      if (r.status !== 401 && r.status !== 403) break;
    } catch (e) {
      last = { status: 0, message: String((e && e.message) || e).slice(0, 200) };
    }
  }

  return res.status(401).json({ error: 'pi_rejected', status: last.status, message: last.message });
}
