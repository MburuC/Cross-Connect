import { useState, useEffect } from 'react';

export default function Home() {
  const [sotd, setSotd] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/saint-of-the-day')
      .then(res => res.json())
      .then(data => {
        setSotd(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <>
      <section className="hero hero-home">
        <div className="hero-overlay fade-in">
          <h1>Welcome to Cross Connect</h1>
          <p>Growing in faith, inspired by the saints.</p>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container text-center">
          <h2 className="section-title">My Faith</h2>
          <p className="section-text">
            Welcome to <strong style={{ color: 'var(--primary-color)' }}>Cross Connect</strong>. This platform helps young people discover the beauty of the Catholic faith through simple, relatable, and engaging content focused on the Eucharist, the Saints, and the Rosary.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Saint of the Day</h2>
          <div className="card" onClick={() => window.location.href='/saints'} style={{cursor: 'pointer'}}>
            {loading ? <div className="loader">Loading Saint...</div> : sotd && !sotd.error ? (
              <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <img src={sotd.image} alt={sotd.name} style={{ width: '200px', height: '200px', objectFit: 'cover', borderRadius: '15px' }} onError={(e) => e.target.src='https://via.placeholder.com/200?text=Saint'} />
                <div style={{ flex: 1, minWidth: '250px' }}>
                  <h3 className="card-title" style={{fontSize: '1.8rem'}}>{sotd.name}</h3>
                  <p className="card-subtitle">Feast Day: {sotd.feast_day}</p>
                  <p style={{fontSize: '1.1rem'}}>{sotd.short_bio}</p>
                </div>
              </div>
            ) : <p>Could not load Saint of the Day.</p>}
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <h2 className="section-title">Daily Reflection</h2>
          <div className="card" style={{ maxWidth: '800px', margin: '0 auto', cursor: 'default' }}>
            <blockquote>
              "To always be close to Jesus, that's my life plan."
              <footer>- Blessed Carlo Acutis</footer>
            </blockquote>
          </div>
        </div>
      </section>
    </>
  );
}
