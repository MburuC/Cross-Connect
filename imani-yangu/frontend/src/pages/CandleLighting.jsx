import React, { useState } from 'react';

export default function CandleLighting() {
  const [candles, setCandles] = useState([]);

  const addCandle = () => {
    const newCandle = {
      id: Date.now(),
      x: Math.random() * 80 + 10, // Avoid edges
      y: Math.random() * 60 + 20,
      scale: 0.8 + Math.random() * 0.4
    };
    setCandles([...candles, newCandle]);
  };

  return (
    <div className="candle-lighting" style={styles.container}>
      <header style={styles.header}>
        <h1 style={{ fontFamily: 'var(--font-heading)', color: '#FFD700' }}>Virtual Votive Candles</h1>
        <p style={{ color: '#DDD' }}>Light a candle for your intention and find a moment of peace.</p>
        <button onClick={addCandle} style={styles.button}>Light a New Candle</button>
      </header>

      <div style={styles.shrine}>
        {candles.map(candle => (
          <div 
            key={candle.id} 
            style={{ 
              ...styles.candleWrapper, 
              left: `${candle.x}%`, 
              top: `${candle.y}%`,
              transform: `scale(${candle.scale})`
            }}
          >
            <div style={styles.flame}></div>
            <div style={styles.wax}></div>
          </div>
        ))}
      </div>

      <div style={styles.overlay}></div>
    </div>
  );
}

const styles = {
  container: { 
    minHeight: '80vh', 
    backgroundColor: '#050505', 
    borderRadius: '30px', 
    position: 'relative', 
    overflow: 'hidden',
    padding: '3rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  header: { 
    zIndex: 10, 
    textAlign: 'center', 
    marginBottom: '2rem',
    color: 'white'
  },
  button: {
    marginTop: '1.5rem',
    padding: '1rem 2.5rem',
    fontSize: '1.1rem',
    fontWeight: '700',
    backgroundColor: '#D4AF37',
    color: 'black',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    boxShadow: '0 0 20px rgba(212, 175, 55, 0.4)',
    transition: 'all 0.3s ease'
  },
  shrine: {
    flex: 1,
    width: '100%',
    position: 'relative',
    backgroundImage: 'linear-gradient(to bottom, #000, #111)',
    borderRadius: '20px',
    border: '2px solid #222'
  },
  candleWrapper: {
    position: 'absolute',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  wax: {
    width: '20px',
    height: '40px',
    backgroundColor: '#EEE',
    borderRadius: '3px',
    backgroundImage: 'linear-gradient(to right, #DDD, #FFF, #DDD)'
  },
  flame: {
    width: '12px',
    height: '18px',
    backgroundColor: '#FF4500',
    borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
    marginBottom: '2px',
    animation: 'flicker 0.1s infinite alternate',
    boxShadow: '0 0 15px #FF8C00, 0 0 30px #FF4500',
    backgroundImage: 'radial-gradient(circle at center, #FFFF00, #FF4500)'
  },
  overlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    pointerEvents: 'none',
    boxShadow: 'inset 0 0 100px rgba(0,0,0,0.8)'
  }
};

// Keyframes would normally be in CSS
const flickerStyle = document.createElement('style');
flickerStyle.innerHTML = `
  @keyframes flicker {
    0% { transform: scale(1) rotate(-1deg); opacity: 0.9; }
    100% { transform: scale(1.1) rotate(1deg); opacity: 1; }
  }
`;
document.head.appendChild(flickerStyle);
