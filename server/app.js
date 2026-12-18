const express = require('express');
const cors = require('cors');
const path = require('path');
const QRCode = require('qrcode');

const app = express();
const port = process.env.PORT || 3000;
const clientDir = path.join(__dirname, '..', 'client');

app.use(express.json());
app.use(cors()); // गरज असल्यास origin array द्या
app.use(express.static(clientDir));

app.get('/', (req, res) => {
  res.sendFile(path.join(clientDir, 'index.html'));
});

app.post('/generate-qr', async (req, res) => {
  try {
    const payload = req.body?.data ?? req.body;
    const { id, price } = payload || {};

    if (!id || price === undefined || price === null || price === '') {
      return res.status(400).json({ error: 'id and price are required' });
    }

    const buffer = await QRCode.toBuffer(JSON.stringify({ id, price }));
    res.type('image/png').send(buffer);
  } catch (err) {
    console.error('QR generation failed:', err);
    res.status(500).json({ error: 'Failed to generate QR code' });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});