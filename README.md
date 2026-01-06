# 💒 Wedding QR Code Generator

A beautiful, elegant QR code generator designed for wedding invitations. Generate permanent QR codes that link to your wedding invitation landing page.

## ✨ Features

- **Beautiful Wedding Theme** - Elegant design with gold accents and romantic aesthetics
- **Custom Colors** - Choose QR code and background colors to match your wedding theme
- **Multiple Sizes** - Generate QR codes from 200px to 600px
- **Download Options** - Save as PNG or SVG format
- **No Expiration** - QR codes are permanent; they work as long as your URL is active
- **Mobile Friendly** - Responsive design works on all devices

## 🚀 Quick Start

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:3000` to see the app.

### Deploy to Vercel

1. Push this repo to GitHub
2. Connect your GitHub repo to Vercel
3. Deploy!

Or use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## 📁 Project Structure

```
├── api/
│   └── generate-qr.js    # Serverless function for QR generation
├── src/
│   ├── components/
│   │   └── QRGenerator.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
│   └── heart.svg         # Favicon
├── index.html
├── package.json
├── vite.config.js
└── vercel.json
```

## 💡 How It Works

1. Enter your wedding invitation URL
2. Customize colors and size (optional)
3. Click "Generate QR Code"
4. Download your QR code in PNG or SVG format
5. Print it on your invitation cards!

## 🎨 Customization

The design uses CSS variables for easy customization. Edit `src/index.css`:

```css
:root {
  --gold: #c9a86c;        /* Primary accent color */
  --gold-light: #e8d5a3;  /* Light accent */
  --cream: #faf8f5;       /* Background */
  /* ... more variables */
}
```

## 📝 Notes

- **QR Code Permanence**: QR codes themselves never expire. The encoded URL is permanent.
- **URL Validity**: Ensure your wedding website URL stays active for at least a year.
- **High Quality**: Uses 'H' (High) error correction for better scanning reliability.

## 💕 Made for Your Special Day

Congratulations on your upcoming wedding! 🎊

---

Built with React, Vite, and deployed on Vercel.


