import React, { useState, useEffect } from 'react';

export default function PrayerWall() {
  const [intentions, setIntentions] = useState([]);
  const [newPrayer, setNewPrayer] = useState('');
  const [author, setAuthor] = useState('');

  useEffect(() => {
    fetchIntentions();
  }, []);

  const fetchIntentions = () => {
    fetch('/api/intentions')
      .then(res => res.json())
      .then(data => setIntentions(data));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newPrayer.trim()) return;

    fetch('/api/intentions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: newPrayer, author: author || 'Anonymous' })
    })
    .then(res => res.json())
    .then(() => {
      setNewPrayer('');
      setAuthor('');
      fetchIntentions();
    });
  };

  const handleAmen = (id) => {
    fetch(`/api/intentions/${id}/amen`, { method: 'POST' })
      .then(res => res.json())
      .then(updated => {
        setIntentions(intentions.map(i => i.id === id ? updated : i));
      });
  };

  return (
    <div className="prayer-wall" style={styles.container}>
      <header style={styles.header}>
            <h1 style={{ fontFamily: 'var(--font-heading)', color: 'var(--primary-color)' }}>Communal Prayer Wall</h1>
            <p style={{ color: 'var(--text-muted)' }}>"Pray for one another, that you may be healed." — James 5:16</p>
      </header>

      <section style={styles.formSection}>
        <form onSubmit={handleSubmit} style={styles.form}>
          <textarea
            placeholder="Share your intention..."
            value={newPrayer}
            onChange={(e) => setNewPrayer(e.target.value)}
            style={styles.textarea}
          />
          <div style={{ display: 'flex', gap: '1rem' }}>
            <input
              type="text"
              placeholder="Your Name (Optional)"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              style={styles.input}
            />
            <button type="submit" style={styles.button}>Post Intention</button>
          </div>
        </form>
      </section>

      <div style={styles.grid}>
        {intentions.map(intent => (
          <div key={intent.id} style={styles.card}>
            <p style={styles.cardText}>"{intent.text}"</p>
            <div style={styles.cardFooter}>
              <span style={styles.cardAuthor}>— {intent.author}</span>
              <button 
                onClick={() => handleAmen(intent.id)} 
                style={styles.amenButton}
              >
                🙏 Amen ({intent.amen_count})
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { padding: '2rem 0' },
  header: { textAlign: 'center', marginBottom: '3rem' },
  formSection: { 
    backgroundColor: 'var(--light-bg)', 
    padding: '2rem', 
    borderRadius: '20px', 
    marginBottom: '4rem',
    boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.05)'
  },
  form: { display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '800px', margin: '0 auto' },
  textarea: { 
    padding: '1.2rem', 
    borderRadius: '12px', 
    border: '1px solid var(--accent-color)', 
    minHeight: '120px',
    fontSize: '1rem',
    fontFamily: 'inherit'
  },
  input: { 
    flex: 1, 
    padding: '0.8rem', 
    borderRadius: '10px', 
    border: '1px solid var(--accent-color)' 
  },
  button: { 
    padding: '0.8rem 2rem', 
    borderRadius: '10px', 
    backgroundColor: 'var(--primary-color)', 
    color: 'white', 
    border: 'none', 
    cursor: 'pointer',
    fontWeight: '600'
  },
  grid: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
    gap: '2rem' 
  },
  card: { 
    backgroundColor: 'var(--card-bg)', 
    padding: '1.5rem', 
    borderRadius: '15px', 
    boxShadow: 'var(--shadow)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    border: '1px solid rgba(0, 35, 102, 0.05)'
  },
  cardText: { 
    fontSize: '1rem', 
    fontStyle: 'italic', 
    lineHeight: '1.6', 
    marginBottom: '1rem',
    color: 'var(--text-color)'
  },
  cardFooter: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    borderTop: '1px solid var(--accent-color)',
    paddingTop: '1rem'
  },
  cardAuthor: { fontSize: '0.85rem', color: 'var(--text-muted)' },
  amenButton: { 
    backgroundColor: 'var(--light-bg)', 
    border: 'none', 
    padding: '0.5rem 1rem', 
    borderRadius: '20px', 
    cursor: 'pointer',
    color: 'var(--primary-color)',
    fontWeight: '700',
    transition: 'var(--transition)'
  }
};
