import { useState, useEffect } from 'react';

export default function DailyReadings() {
  const [reading, setReading] = useState(null);
  const [saint, setSaint] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch RSS feed via rss2json
    const fetchReading = fetch('https://api.rss2json.com/v1/api.json?rss_url=https://bible.usccb.org/readings.rss')
      .then(res => res.json())
      .then(data => {
         if (data.items && data.items.length > 0) {
            setReading(data.items[0]);
         }
      })
      .catch(err => console.error("Error fetching readings", err));

    // Fetch Saint of the Day from Backend
    const fetchSaint = fetch('/api/saint-of-the-day')
      .then(res => res.json())
      .then(data => setSaint(data))
      .catch(err => console.error("Error fetching saint", err));

    Promise.all([fetchReading, fetchSaint]).then(() => setLoading(false));
  }, []);
  return (
    <>
      <section className="hero" style={{ background: 'linear-gradient(135deg, var(--secondary-light), var(--secondary-color))', height: '40vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
        <div className="hero-overlay fade-in" style={{ padding: '3rem', borderRadius: '15px' }}>
          <h1>Daily Readings</h1>
          <p>Nourish your soul with the Word of God.</p>
        </div>
      </section>

      <section className="section bg-light" style={{ minHeight: '60vh' }}>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
          
          {/* Readings Card */}
          <div className="card" style={{ flex: '2', minWidth: '300px', borderTop: '5px solid var(--primary-color)' }}>
            <h2 className="section-title" style={{ fontSize: '2rem', textAlign: 'left', marginBottom: '0.5rem' }}>Today's Mass Readings</h2>
            
            {loading ? (
              <div className="loader">Loading daily readings...</div>
            ) : reading ? (
              <>
                <p className="card-subtitle" style={{ marginBottom: '1.5rem', fontSize: '1.1rem', color: '#666' }}>{reading.title || "Daily Catholic Readings"}</p>
                
                <div 
                  className="reading-content"
                  style={{ fontSize: '1.15rem', lineHeight: '1.8', fontFamily: 'var(--font-main)' }}
                  dangerouslySetInnerHTML={{ __html: reading.description }}
                />
                
                <a href={reading.link} target="_blank" rel="noreferrer" style={{ display: 'inline-block', marginTop: '1.5rem', padding: '0.8rem 1.5rem', background: 'var(--secondary-color)', color: '#fff', textDecoration: 'none', borderRadius: '5px', fontWeight: 'bold' }}>Read Full Text on USCCB</a>
              </>
            ) : (
              <p>Failed to load today's readings. Please try again later.</p>
            )}
          </div>

          {/* Saint of the Day Card */}
          <div className="card fade-in" style={{ flex: '1', minWidth: '300px', borderTop: '5px solid var(--secondary-color)', background: 'var(--primary-dark)', color: '#fff' }}>
            <h2 className="section-title" style={{ fontSize: '1.8rem', textAlign: 'left', marginBottom: '1rem', color: '#fff' }}>Saint of the Day</h2>
            {loading ? (
              <div className="loader" style={{ borderColor: '#fff', borderTopColor: 'transparent' }}></div>
            ) : saint ? (
              <div style={{ textAlign: 'center' }}>
                <img src={saint.image} alt={saint.name} style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '10px', marginBottom: '1.5rem', boxShadow: '0 4px 10px rgba(0,0,0,0.5)' }} onError={(e) => e.target.src='https://via.placeholder.com/300?text=Saint'} />
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--secondary-light)' }}>{saint.name}</h3>
                <p style={{ fontStyle: 'italic', color: '#ddd' }}>{saint.feast_day}</p>
                <p style={{ marginTop: '1rem', lineHeight: '1.6', color: '#eee' }}>{saint.short_bio}</p>
                <a href="/saints" style={{ display: 'inline-block', marginTop: '1.5rem', padding: '0.6rem 1.5rem', border: '2px solid var(--secondary-light)', color: 'var(--secondary-light)', textDecoration: 'none', borderRadius: '5px', fontWeight: 'bold', transition: 'all 0.3s' }}>See All Saints</a>
              </div>
            ) : (
              <p>Could not load the Saint of the Day.</p>
            )}
          </div>

        </div>
      </section>
    </>
  );
}
