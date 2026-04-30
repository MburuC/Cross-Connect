import { useState, useEffect } from 'react';

export default function Eucharist() {
  const [miracles, setMiracles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/miracles')
      .then(res => res.json())
      .then(data => {
        setMiracles(data);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  return (
    <>
      <section className="hero hero-eucharist">
        <div className="hero-overlay fade-in">
          <h1>The Holy Eucharist</h1>
          <p>"My Highway to Heaven"</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">What is the Eucharist?</h2>
          <p className="section-text">The Eucharist is the source and summit of the Christian life. We believe that during the Mass, bread and wine truly become the Body, Blood, Soul, and Divinity of Jesus Christ.</p>

          <h2 className="section-title">Why it matters for youth</h2>
          <p className="section-text">In a noisy world, the Eucharist offers us an intimate encounter with Christ. It gives us strength to face struggles and reminds us we are unconditionally loved.</p>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <h2 className="section-title">Eucharistic Miracles</h2>
          <div className="grid-container">
            {loading ? <div className="loader">Loading miracles...</div> : miracles.map((m, idx) => (
              <div key={m.id} className="card fade-in" style={{animationDelay: `${idx * 0.1}s`, cursor: 'default'}}>
                <img src={m.image} alt={m.title} className="card-img-top" onError={(e) => e.target.src='https://via.placeholder.com/400x250?text=Miracle'} />
                <h3 className="card-title">{m.title}</h3>
                <p className="card-subtitle">{m.location}, {m.country} ({m.year})</p>
                <p>{m.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
