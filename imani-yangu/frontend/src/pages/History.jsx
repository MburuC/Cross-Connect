export default function History() {
  return (
    <>
      <section className="hero hero-history" style={{ background: 'linear-gradient(135deg, var(--secondary-color), var(--primary-color))', height: '40vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
        <div className="hero-overlay fade-in" style={{ background: 'rgba(0,0,0,0.5)', padding: '3rem', borderRadius: '15px' }}>
          <h1>History of the Catholic Church</h1>
          <p>Two millennia of faith, tradition, and grace.</p>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <h2 className="section-title">A Journey Through Time</h2>
          <p className="section-text">The Catholic Church has a rich and complex history tracing back to Jesus Christ and the Apostles. It has significantly shaped Western civilization.</p>

          <div className="timeline-container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
            
            <div className="card fade-in" style={{ borderLeft: '5px solid var(--primary-color)' }}>
              <h3 className="card-title">Early Church (33 AD - 313 AD)</h3>
              <p>Founded by Jesus Christ, who appointed Peter as the first Pope. The early Christians faced fierce persecution under the Roman Empire but grew rapidly due to the witness of the martyrs and their radical love for one another.</p>
            </div>

            <div className="card fade-in" style={{ borderLeft: '5px solid var(--primary-color)', animationDelay: '0.1s' }}>
              <h3 className="card-title">The Middle Ages (476 AD - 1500 AD)</h3>
              <p>The Church became the central stabilizing force in Europe after the fall of Rome. Monasteries preserved ancient knowledge, and great universities and cathedrals were built. Outstanding theologians like St. Thomas Aquinas emerged.</p>
            </div>

            <div className="card fade-in" style={{ borderLeft: '5px solid var(--primary-color)', animationDelay: '0.2s' }}>
              <h3 className="card-title">Reformation and Trent (1517 AD - 1648 AD)</h3>
              <p>The Protestant Reformation led to theological divisions. In response, the Catholic Church convened the Council of Trent, initiating the Counter-Reformation to clarify doctrine and eliminate corrupt practices.</p>
            </div>

            <div className="card fade-in" style={{ borderLeft: '5px solid var(--primary-color)', animationDelay: '0.3s' }}>
              <h3 className="card-title">Modern Era to Vatican II (19th - 20th C.)</h3>
              <p>Facing the Enlightenment and industrialization, the Church championed social justice (Rerum Novarum). The Second Vatican Council (1962-1965) renewed Church practices for the modern world, emphasizing the universal call to holiness.</p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
