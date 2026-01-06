import QRCode from 'qrcode';

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { url, size = 400, color = '#1a1a1a', bgColor = '#ffffff' } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    // Generate QR code as data URL
    const qrDataUrl = await QRCode.toDataURL(url, {
      width: size,
      margin: 2,
      color: {
        dark: color,
        light: bgColor
      },
      errorCorrectionLevel: 'H' // High error correction for better scanning
    });

    return res.status(200).json({ 
      success: true, 
      qrCode: qrDataUrl,
      url: url,
      generatedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('QR Generation Error:', error);
    return res.status(500).json({ error: 'Failed to generate QR code' });
  }
}


