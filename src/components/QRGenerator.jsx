import { useState, useRef } from 'react'
import QRCode from 'qrcode'

function QRGenerator() {
  const [url, setUrl] = useState('')
  const [qrCode, setQrCode] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [size, setSize] = useState(400)
  const [qrColor, setQrColor] = useState('#1a1a1a')
  const [bgColor, setBgColor] = useState('#ffffff')
  const [coupleNames, setCoupleNames] = useState('Govindaraj & Sathya')
  const canvasRef = useRef(null)

  const generateQR = async () => {
    if (!url.trim()) {
      setError('Please enter your wedding invitation URL')
      return
    }

    // Basic URL validation
    try {
      new URL(url)
    } catch {
      setError('Please enter a valid URL (e.g., https://yourwedding.com)')
      return
    }

    setLoading(true)
    setError('')

    try {
      // Generate QR code client-side
      const qrDataUrl = await QRCode.toDataURL(url, {
        width: size,
        margin: 2,
        color: {
          dark: qrColor,
          light: bgColor
        },
        errorCorrectionLevel: 'H'
      })
      
      setQrCode(qrDataUrl)
    } catch (err) {
      console.error('QR Generation Error:', err)
      setError('Failed to generate QR code. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const downloadQR = async (format) => {
    if (!qrCode) return

    // Create a canvas to combine title + QR (no URL)
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    
    const sidePadding = 40
    const topPadding = 50
    const titleAreaHeight = 100
    const bottomPadding = 40
    const qrSize = size
    
    const canvasWidth = qrSize + (sidePadding * 2)
    const canvasHeight = topPadding + titleAreaHeight + qrSize + bottomPadding
    
    canvas.width = canvasWidth
    canvas.height = canvasHeight
    
    // Background
    ctx.fillStyle = bgColor
    ctx.fillRect(0, 0, canvasWidth, canvasHeight)
    
    // Add decorative border
    ctx.strokeStyle = '#c9a86c'
    ctx.lineWidth = 3
    ctx.strokeRect(10, 10, canvasWidth - 20, canvasHeight - 20)
    
    // Inner border
    ctx.strokeStyle = '#e8d5a3'
    ctx.lineWidth = 1
    ctx.strokeRect(18, 18, canvasWidth - 36, canvasHeight - 36)
    
    // Title: "Govindaraj & Sathya" - centered in title area
    const titleY = topPadding + 35
    ctx.fillStyle = '#c9a86c'
    ctx.font = 'bold 28px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(coupleNames, canvasWidth / 2, titleY)
    
    // Subtitle: "Wedding Invitation"
    const subtitleY = topPadding + 70
    ctx.fillStyle = '#8b7355'
    ctx.font = 'italic 20px Georgia, serif'
    ctx.fillText('Wedding Invitation', canvasWidth / 2, subtitleY)
    
    // Load and draw QR code
    const qrImage = new Image()
    qrImage.src = qrCode
    
    await new Promise((resolve) => {
      qrImage.onload = () => {
        // Draw QR code centered below title
        const qrX = sidePadding
        const qrY = topPadding + titleAreaHeight
        ctx.drawImage(qrImage, qrX, qrY, qrSize, qrSize)
        resolve()
      }
    })
    
    // Add small heart decorations near title
    ctx.fillStyle = '#c9a86c'
    ctx.font = '16px serif'
    ctx.fillText('♥', 35, titleY)
    ctx.fillText('♥', canvasWidth - 35, titleY)
    
    // Download
    const link = document.createElement('a')
    
    if (format === 'png') {
      link.download = 'Govi-sathya-wed.png'
      link.href = canvas.toDataURL('image/png')
    } else if (format === 'svg') {
      // For SVG, create with embedded image (no URL)
      const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${canvasWidth}" height="${canvasHeight}">
  <rect width="100%" height="100%" fill="${bgColor}"/>
  <rect x="10" y="10" width="${canvasWidth - 20}" height="${canvasHeight - 20}" fill="none" stroke="#c9a86c" stroke-width="3"/>
  <rect x="18" y="18" width="${canvasWidth - 36}" height="${canvasHeight - 36}" fill="none" stroke="#e8d5a3" stroke-width="1"/>
  <text x="${canvasWidth / 2}" y="${titleY}" font-family="Georgia, serif" font-size="28" font-weight="bold" fill="#c9a86c" text-anchor="middle" dominant-baseline="middle">${coupleNames}</text>
  <text x="${canvasWidth / 2}" y="${subtitleY}" font-family="Georgia, serif" font-size="20" font-style="italic" fill="#8b7355" text-anchor="middle" dominant-baseline="middle">Wedding Invitation</text>
  <image href="${qrCode}" x="${sidePadding}" y="${topPadding + titleAreaHeight}" width="${qrSize}" height="${qrSize}"/>
  <text x="35" y="${titleY}" font-size="16" fill="#c9a86c" dominant-baseline="middle">♥</text>
  <text x="${canvasWidth - 35}" y="${titleY}" font-size="16" fill="#c9a86c" dominant-baseline="middle">♥</text>
</svg>`
      const blob = new Blob([svgContent], { type: 'image/svg+xml' })
      link.download = 'Govi-sathya-wed.svg'
      link.href = URL.createObjectURL(blob)
    }
    
    link.click()
  }

  // Download just the QR code without the card design
  const downloadQROnly = () => {
    if (!qrCode) return
    const link = document.createElement('a')
    link.download = 'qr-code-only.png'
    link.href = qrCode
    link.click()
  }

  return (
    <div className="qr-generator">
      <div className="card">
        <div className="card-header">
          <span className="card-icon">💒</span>
          <h2>Create Your QR Code</h2>
        </div>

        <div className="form-group">
          <label htmlFor="coupleNames">Couple Names</label>
          <input
            type="text"
            id="coupleNames"
            value={coupleNames}
            onChange={(e) => setCoupleNames(e.target.value)}
            placeholder="e.g., John & Jane"
            className="input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="url">Wedding Invitation URL</label>
          <input
            type="url"
            id="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://yourwedding.com/invitation"
            className="input"
            onKeyDown={(e) => e.key === 'Enter' && generateQR()}
          />
        </div>

        <div className="options-grid">
          <div className="form-group">
            <label htmlFor="size">Size (px)</label>
            <select 
              id="size" 
              value={size} 
              onChange={(e) => setSize(Number(e.target.value))}
              className="select"
            >
              <option value={200}>200 x 200</option>
              <option value={300}>300 x 300</option>
              <option value={400}>400 x 400</option>
              <option value={500}>500 x 500</option>
              <option value={600}>600 x 600</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="qrColor">QR Color</label>
            <div className="color-input-wrapper">
              <input
                type="color"
                id="qrColor"
                value={qrColor}
                onChange={(e) => setQrColor(e.target.value)}
                className="color-input"
              />
              <span className="color-value">{qrColor}</span>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="bgColor">Background</label>
            <div className="color-input-wrapper">
              <input
                type="color"
                id="bgColor"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="color-input"
              />
              <span className="color-value">{bgColor}</span>
            </div>
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        <button 
          onClick={generateQR} 
          disabled={loading}
          className="generate-btn"
        >
          {loading ? (
            <>
              <span className="spinner"></span>
              Generating...
            </>
          ) : (
            <>✨ Generate QR Code</>
          )}
        </button>
      </div>

      {qrCode && (
        <div className="card result-card">
          <div className="card-header">
            <span className="card-icon">💍</span>
            <h2>Your Wedding QR Code</h2>
          </div>

          <div className="qr-preview">
            <div className="qr-card-preview">
              <div className="preview-title">{coupleNames}</div>
              <div className="preview-subtitle">Wedding Invitation</div>
              <div className="qr-frame">
                <img src={qrCode} alt="Wedding QR Code" />
              </div>
            </div>
          </div>

          <div className="download-buttons">
            <button onClick={() => downloadQR('png')} className="download-btn png">
              📥 Download Card (PNG)
            </button>
            <button onClick={() => downloadQR('svg')} className="download-btn svg">
              📥 Download Card (SVG)
            </button>
          </div>

          <button onClick={downloadQROnly} className="download-btn-secondary">
            Download QR Only (without text)
          </button>

          <div className="info-box">
            <span className="info-icon">ℹ️</span>
            <p>
              <strong>Tip:</strong> QR codes never expire! As long as your wedding 
              invitation URL remains active, guests can scan this code anytime.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default QRGenerator
