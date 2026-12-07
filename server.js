// Optional WhatsApp notification backend for VELORA.
// Requires a Meta WhatsApp Cloud API setup and a public HTTPS deployment.
// Never put these credentials in index.html or share them publicly.
const express = require('express');
const path = require('path');

const app = express();
app.use(express.json({ limit: '10kb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/submit-name', async (req, res) => {
  const name = String(req.body?.name || '').trim().slice(0, 40);
  const status = req.body?.status === 'special' ? 'SPECIAL (Manav)' : 'NORMAL';
  if (!name) return res.status(400).json({ ok: false });

  // Without these environment variables, the website still works,
  // but no WhatsApp alert is sent.
  const { WA_TOKEN, WA_PHONE_NUMBER_ID, OWNER_WHATSAPP } = process.env;
  if (!WA_TOKEN || !WA_PHONE_NUMBER_ID || !OWNER_WHATSAPP) {
    return res.json({ ok: true, notification: 'not_configured' });
  }

  try {
    const response = await fetch(`https://graph.facebook.com/v22.0/${WA_PHONE_NUMBER_ID}/messages`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${WA_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: OWNER_WHATSAPP,
        type: 'text',
        text: { body: `VELORA submission\nName: ${name}\nStatus: ${status}` }
      })
    });
    if (!response.ok) {
      const detail = await response.text();
      console.error('WhatsApp API error:', detail);
      return res.status(502).json({ ok: false });
    }
    return res.json({ ok: true, notification: 'sent' });
  } catch (err) {
    console.error(err);
    return res.status(502).json({ ok: false });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`VELORA running on port ${port}`));
