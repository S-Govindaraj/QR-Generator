import { useState } from 'react'
import QRGenerator from './components/QRGenerator'

function App() {
  return (
    <div className="app">
      <div className="floating-hearts">
        {[...Array(6)].map((_, i) => (
          <span key={i} className="heart" style={{ 
            left: `${Math.random() * 100}%`,
            animationDelay: `${i * 2}s`,
            animationDuration: `${15 + Math.random() * 10}s`
          }}>♥</span>
        ))}
      </div>
      
      <header className="header">
        <div className="header-ornament">✦</div>
        <h1 className="title">Wedding Invitation</h1>
        <p className="subtitle">QR Code Generator</p>
        <div className="header-ornament">✦</div>
      </header>

      <main className="main">
        <QRGenerator />
      </main>

      <footer className="footer">
        <p>Made with ♥ for your special day</p>
      </footer>
    </div>
  )
}

export default App


