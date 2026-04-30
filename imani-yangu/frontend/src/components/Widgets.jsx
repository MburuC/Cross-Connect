import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Widgets() {
  const [saint, setSaint] = useState(null);
  const [reading, setReading] = useState(null);

  useEffect(() => {
    fetch('/api/saint-of-the-day')
      .then(res => res.json())
      .then(data => setSaint(data));

    fetch('https://api.rss2json.com/v1/api.json?rss_url=https://bible.usccb.org/readings/daily/rss')
      .then(res => res.json())
      .then(data => {
        if (data.items && data.items.length > 0) {
          setReading(data.items[0]);
        }
      });
  }, []);

  return (
    <aside className="widgets-column" style={styles.container}>
      <div style={styles.section}>
        <h3 style={styles.title}>Saint of the Day</h3>
        {saint ? (
          <div style={styles.card}>
            <img src={saint.image} alt={saint.name} style={styles.saintImage} />
            <h4 style={styles.saintName}>{saint.name}</h4>
            <p style={styles.saintText}>{saint.short_bio}</p>
            <Link to="/readings" style={styles.link}>Read More</Link>
          </div>
        ) : <p>Loading...</p>}
      </div>

      <div style={styles.section}>
        <h3 style={styles.title}>Daily Reading</h3>
        {reading ? (
          <div style={styles.card}>
            <h4 style={styles.readingTitle}>{reading.title}</h4>
            <p style={styles.readingText}>{reading.description.replace(/<[^>]*>?/gm, '').substring(0, 150)}...</p>
            <Link to="/readings" style={styles.link}>View Full Reading</Link>
          </div>
        ) : <p>Loading...</p>}
      </div>

      <div style={styles.quote}>
        <p>"To always be close to Jesus, that's my life plan."</p>
        <span>— Bl. Carlo Acutis</span>
      </div>
    </aside>
  );
}

const styles = {
  container: {
    width: 'var(--widget-width)',
    height: '100vh',
    position: 'sticky',
    top: 0,
    padding: '2rem 1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '2.5rem',
    overflowY: 'auto'
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  title: {
    fontSize: '0.9rem',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    color: 'var(--text-muted)',
    borderBottom: '1px solid var(--accent-color)',
    paddingBottom: '0.5rem'
  },
  card: {
    backgroundColor: 'var(--card-bg)',
    borderRadius: '15px',
    padding: '1.2rem',
    boxShadow: 'var(--shadow)',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.8rem'
  },
  saintImage: {
    width: '100%',
    height: '140px',
    objectFit: 'cover',
    borderRadius: '10px'
  },
  saintName: {
    fontSize: '1.1rem',
    color: 'var(--primary-color)',
    fontFamily: 'var(--font-heading)'
  },
  saintText: {
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
    lineHeight: '1.4'
  },
  readingTitle: {
    fontSize: '1rem',
    color: 'var(--primary-color)'
  },
  readingText: {
    fontSize: '0.85rem',
    color: 'var(--text-color)',
    lineHeight: '1.5'
  },
  link: {
    fontSize: '0.8rem',
    color: 'var(--secondary-color)',
    textDecoration: 'none',
    fontWeight: 'bold',
    alignSelf: 'flex-start'
  },
  quote: {
    marginTop: 'auto',
    padding: '1.5rem',
    backgroundColor: 'var(--primary-color)',
    color: 'white',
    borderRadius: '15px',
    fontSize: '0.9rem',
    fontStyle: 'italic',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  }
};
