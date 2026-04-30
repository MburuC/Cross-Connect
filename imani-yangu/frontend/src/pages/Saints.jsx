import { useState, useEffect } from 'react';

export default function Saints() {
  const [saints, setSaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSaint, setSelectedSaint] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetch('/api/saints')
      .then(res => res.json())
      .then(data => {
        setSaints(data);
        setLoading(false);
      });
  }, []);

  const openModal = async (id) => {
    try {
      const res = await fetch(`/api/saints/${id}`);
      const data = await res.json();
      if (!data.error) setSelectedSaint(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <section className="hero hero-saints">
        <div className="hero-overlay fade-in">
          <h1>The Saints</h1>
          <p>Our friends in Heaven, pointing us to Christ.</p>
        </div>
      </section>

      <section className="section bg-light" style={{ paddingBottom: '2rem' }}>
        <div className="container">
          <input 
            type="text" 
            placeholder="Search saints by name..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ 
              width: '100%', 
              padding: '1rem 1.5rem', 
              fontSize: '1.2rem', 
              borderRadius: '30px', 
              border: '2px solid var(--primary-color)', 
              outline: 'none',
              boxShadow: 'var(--shadow)',
              fontFamily: 'var(--font-main)'
            }}
          />
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="grid-container">
            {loading ? <div className="loader">Loading saints...</div> : 
              saints.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase())).map((s, idx) => (
              <div key={s.id} className="card clickable fade-in" style={{animationDelay: `${(idx % 10) * 0.1}s`}} onClick={() => openModal(s.id)}>
                <img src={s.image} alt={s.name} className="card-img-top" onError={(e) => e.target.src='https://via.placeholder.com/400x250?text=Saint'} />
                <h3 className="card-title">{s.name}</h3>
                <p className="card-subtitle">{s.birth_year} - {s.death_year}</p>
                <p>{s.short_bio}</p>
              </div>
            ))}
            {!loading && saints.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
              <p style={{ textAlign: 'center', gridColumn: '1 / -1', fontSize: '1.2rem', color: '#666' }}>No saints found matching "{searchQuery}"</p>
            )}
          </div>
        </div>
      </section>

      {selectedSaint && (
        <div className="modal-overlay" onClick={() => setSelectedSaint(null)}>
          <div className="modal-content fade-in" onClick={e => e.stopPropagation()}>
            <span className="close-btn" onClick={() => setSelectedSaint(null)}>&times;</span>
            <div style={{ textAlign: 'center' }}>
              <img src={selectedSaint.image} alt={selectedSaint.name} style={{ width: '100%', maxHeight: '350px', objectFit: 'cover', borderRadius: '10px', marginBottom: '1.5rem' }} onError={(e) => e.target.src='https://via.placeholder.com/600x350?text=Saint'} />
              <h2 style={{ color: 'var(--primary-color)', fontSize: '2rem' }}>{selectedSaint.name}</h2>
              <p className="card-subtitle" style={{ fontSize: '1.1rem', color:'#666' }}>Feast Day: {selectedSaint.feast_day} &bull; Patron of: {selectedSaint.patron_of}</p>
            </div>
            <p style={{ marginTop: '1.5rem', fontSize: '1.1rem', lineHeight: '1.7', color: '#444' }}>{selectedSaint.full_story}</p>
            <blockquote style={{ marginTop: '2rem' }}>
              "{selectedSaint.quote}"
            </blockquote>
          </div>
        </div>
      )}
    </>
  );
}
