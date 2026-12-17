// Vercel Serverless Function — Pi mainnet app.
// Route: GET /api/pi/payment?id=<paymentId>
// Env: PI_SECRET_KEY (this app's Server API Key from the Pi Developer Portal)
//
// Reads one payment back from Pi's servers with the server key, so the app can
// show the amount, the payment id, the txid and Pi's own status flags from Pi
// rather than from the browser. A payment id is unguessable and the response
// carries no Pioneer data beyond the payment itself.

const PI_API_BASE = 'https://api.minepi.com/v2';

function clean(v) {
  // Env values have picked up invisible characters before (a U+200F at the
  // start of PI_SECRET_KEY broke fetch headers), so strip anything non-ASCII.
  return String(v || '').replace(/[^\x20-\x7E]/g, '').trim();
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const query = req.query || {};
  const id = String(query.id || query.paymentId || '').trim();
  if (!id || !/^[A-Za-z0-9_-]{6,80}$/.test(id)) {
    return res.status(400).json({ error: 'Missing or invalid payment id' });
  }

  const key = clean(process.env.PI_SECRET_KEY || process.env.PI_API_KEY);
  if (!key) {
    return res.status(500).json({ error: 'PI_SECRET_KEY is not configured' });
  }

  try {
    const r = await fetch(`${PI_API_BASE}/payments/${encodeURIComponent(id)}`, {
      method: 'GET',
      headers: { Authorization: `Key ${key}` },
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) {
      return res.status(r.status).json({ error: data });
    }
    return res.status(200).json({ payment: data });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
