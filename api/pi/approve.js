// Vercel Serverless Function — Pi mainnet app.
// Route: POST /api/pi/approve
// Env: PI_SECRET_KEY (this mainnet app's Server API Key, from the Pi Developer Portal)
//
// Phase I of the Pi payment flow: the browser hands the payment id to this
// function, which marks the payment approved so the Pioneer can sign the
// transaction in the Pi payment sheet.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
  const { paymentId } = body;

  if (!paymentId) {
    return res.status(400).json({ error: 'Missing paymentId' });
  }

  // The Testnet secret stored in Vercel once contained an invisible
  // U+200F character at its start (from copy-paste), which broke fetch()
  // headers with a ByteString error. Strip every non-ASCII character
  // and surrounding whitespace so a dirty env value still works.
  const PI_SECRET_KEY = (process.env.PI_SECRET_KEY || '').replace(/[^\x20-\x7E]/g, '').trim();
  if (!PI_SECRET_KEY) {
    return res.status(500).json({ error: 'PI_SECRET_KEY is not configured' });
  }

  try {
    const response = await fetch(`https://api.minepi.com/v2/payments/${paymentId}/approve`, {
      method: 'POST',
      headers: {
        Authorization: `Key ${PI_SECRET_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      return res.status(200).json({ approved: true });
    }
    const error = await response.json().catch(() => ({ message: 'Pi API error' }));
    return res.status(response.status).json({ error });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
