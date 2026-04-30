import { useState, useEffect } from 'react';

export default function Rosary() {
  const [mysteries, setMysteries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState(null);

  const rosaryTypesData = [
    {
      id: 1,
      name: 'Dominican Rosary',
      color: 'var(--primary-color)',
      short_desc: 'The standard 5-decade rosary most Catholics pray today.',
      full_desc: 'The Dominican Rosary is the traditional and most widely practiced form of the Rosary. It cultivates meditation on the life of Christ through the Joyful, Sorrowful, Glorious, and Luminous Mysteries. Tradition holds it was given to St. Dominic by the Blessed Virgin Mary to combat the Albigensian heresy.'
    },
    {
      id: 2,
      name: 'Franciscan Crown',
      color: 'var(--secondary-color)',
      short_desc: 'A 7-decade rosary focusing on the Seven Joys of Mary.',
      full_desc: 'Also known as the Seraphic Rosary, it consists of 7 decades focusing on the Seven Joys of Mary. It originated in the Franciscan order in 1422 after the Blessed Mother appeared to a young novice, encouraging him to weave a crown of prayers instead of physical flowers.'
    },
    {
      id: 3,
      name: 'Chaplet of Seven Sorrows',
      color: '#b71c1c',
      short_desc: 'Meditates on the Seven Sorrows of Mary.',
      full_desc: 'Originated with the Servite Order. It meditates on the Seven Sorrows of Mary (e.g. The Prophecy of Simeon, the Flight into Egypt, Mary at the foot of the Cross), providing immense consolation and a deeper sharing in Christ\'s passion. It was highly recommended by Our Lady of Kibeho in the 1980s.'
    },
    {
      id: 4,
      name: 'Chaplet of Divine Mercy',
      color: '#0288d1',
      short_desc: 'A powerful prayer for God\'s mercy given to St. Faustina.',
      full_desc: 'Prayed on standard Dominican rosary beads, this chaplet asks God for His infinite mercy on us and the whole world. It was given directly to St. Faustina Kowalska by Jesus in the 1930s and is especially powerful when prayed at the Hour of Mercy (3:00 PM).'
    },
    {
      id: 5,
      name: 'Brigittine Rosary',
      color: '#5e35b1',
      short_desc: 'A 6-decade rosary given to St. Bridget of Sweden.',
      full_desc: 'The Brigittine Rosary honors the 63 years Mary lived on earth, consisting of six decades. It focuses on the Joyful, Sorrowful, and Glorious mysteries with an additional unique mystery for each set to total six mysteries per set.'
    }
  ];

  useEffect(() => {
    fetch('/api/rosary')
      .then(res => res.json())
      .then(data => {
        setMysteries(data);
        setLoading(false);
      });
  }, []);

  return (
    <>
      <section className="hero hero-rosary">
        <div className="hero-overlay fade-in">
          <h1>The Holy Rosary</h1>
          <p>A simple guide to daily prayer with Mary.</p>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <h2 className="section-title">How to Pray the Rosary</h2>
          <div className="card" style={{ maxWidth: '800px', margin: '0 auto', cursor: 'default' }}>
            <ol style={{ paddingLeft: '2rem', fontSize: '1.1rem', lineHeight: '2' }}>
              <li>Make the Sign of the Cross and say the "Apostles' Creed"</li>
              <li>Say the "Our Father"</li>
              <li>Say three "Hail Marys" for Faith, Hope, and Charity</li>
              <li>Say the "Glory Be"</li>
              <li>Announce the First Mystery and then say the "Our Father"</li>
              <li>Say ten "Hail Marys" while meditating on the Mystery</li>
              <li>Say the "Glory Be" and the "Fatima Prayer"</li>
              <li>Repeat steps 5-7 for the remaining Mysteries</li>
              <li>Conclude with the "Hail Holy Queen"</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <h2 className="section-title">Types of Rosaries</h2>
          <div className="grid-container">
            {rosaryTypesData.map((type, idx) => (
              <div 
                key={type.id} 
                className="card clickable fade-in" 
                style={{ borderTop: `4px solid ${type.color}`, animationDelay: `${idx * 0.1}s` }}
                onClick={() => setSelectedType(type)}
              >
                <h3 className="card-title">{type.name}</h3>
                <p>{type.short_desc}</p>
                <p style={{ marginTop: '1rem', color: type.color, fontWeight: 'bold', fontSize: '0.9rem' }}>Click to read more &rarr;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rosary Type Modal */}
      {selectedType && (
        <div className="modal-overlay" onClick={() => setSelectedType(null)}>
          <div className="modal-content fade-in" onClick={e => e.stopPropagation()}>
            <span className="close-btn" onClick={() => setSelectedType(null)}>&times;</span>
            <div style={{ textAlign: 'center', marginBottom: '1.5rem', borderBottom: `2px solid ${selectedType.color}`, paddingBottom: '1rem' }}>
              <h2 style={{ color: selectedType.color, fontSize: '2.2rem' }}>{selectedType.name}</h2>
            </div>
            <p style={{ fontSize: '1.15rem', lineHeight: '1.8', color: '#444' }}>{selectedType.full_desc}</p>
          </div>
        </div>
      )}

      <section className="section">
        <div className="container">
          <h2 className="section-title">The Joyful Mysteries</h2>
          <div>
            {loading ? <div className="loader">Loading mysteries...</div> : mysteries.map((m, idx) => (
              <div key={m.id} className="card fade-in" style={{animationDelay: `${idx * 0.1}s`, display: 'flex', gap: '2rem', flexWrap: 'wrap', marginBottom: '2rem', cursor: 'default'}}>
                <img src={m.image} alt={m.title} style={{ width: '200px', height: '200px', objectFit: 'cover', borderRadius: '15px' }} onError={(e) => e.target.src='https://via.placeholder.com/200?text=Mystery'} />
                <div style={{ flex: 1, minWidth: '250px' }}>
                  <h3 className="card-title" style={{fontSize: '1.5rem'}}>Mystery {idx + 1}: {m.title}</h3>
                  <p className="card-subtitle" style={{fontSize: '1.1rem'}}>{m.scripture_reference}</p>
                  <p style={{fontSize: '1.15rem', color: '#555'}}>{m.meditation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
