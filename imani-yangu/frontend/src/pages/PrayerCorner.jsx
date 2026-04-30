import { useState } from 'react';

export default function PrayerCorner() {
  const [intention, setIntention] = useState({ name: '', request: '' });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!intention.request.trim()) {
      setToast({ type: 'error', message: 'Prayer intention cannot be empty.' });
      setTimeout(() => setToast(null), 3000);
      return;
    }
    setLoading(true);
    // Simulate submission delay
    setTimeout(() => {
      setLoading(false);
      setToast({ type: 'success', message: 'Your intention has been submitted. We will pray for you!' });
      setIntention({ name: '', request: '' });
      setTimeout(() => setToast(null), 4000);
    }, 1200);
  };
  return (
    <>
      <section className="hero" style={{ background: 'linear-gradient(135deg, var(--primary-color), var(--primary-dark))', height: '40vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
        <div className="hero-overlay fade-in" style={{ padding: '3rem', borderRadius: '15px' }}>
          <h1 style={{ color: '#fff' }}>Prayer Corner</h1>
          <p style={{ color: '#fff' }}>"Prayer is the oxygen of the soul." - St. Padre Pio</p>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <p className="section-text">Find peace, join in traditional prayers, or submit an intention for our community to pray for you.</p>

          <div className="grid-container">
            <div className="card fade-in">
              <h3 className="card-title">Basic Prayers</h3>
              <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
                <li style={{ marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid #eee' }}>
                  <strong>Our Father</strong><br/>
                  <span style={{ fontSize: '0.9rem', color: '#666' }}>Our Father, Who art in heaven, Hallowed be Thy Name...</span>
                </li>
                <li style={{ marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid #eee' }}>
                  <strong>Hail Mary</strong><br/>
                  <span style={{ fontSize: '0.9rem', color: '#666' }}>Hail Mary, full of grace. The Lord is with thee...</span>
                </li>
                <li>
                  <strong>Glory Be</strong><br/>
                  <span style={{ fontSize: '0.9rem', color: '#666' }}>Glory be to the Father, and to the Son, and to the Holy Spirit...</span>
                </li>
              </ul>
            </div>

            <div className="card fade-in" style={{ animationDelay: '0.1s' }}>
              <h3 className="card-title">St. Michael Prayer</h3>
              <p style={{ fontStyle: 'italic', marginTop: '1rem', lineHeight: '1.8', color: '#444' }}>
                St. Michael the Archangel, defend us in battle. Be our defense against the wickedness and snares of the Devil. 
                May God rebuke him, we humbly pray, and do thou, O Prince of the heavenly hosts, by the power of God, 
                thrust into hell Satan, and all the evil spirits, who prowl about the world seeking the ruin of souls. Amen.
              </p>
            </div>

            <div className="card fade-in" style={{ animationDelay: '0.2s', background: 'var(--secondary-color)', color: 'white' }}>
              <h3 className="card-title" style={{ color: 'var(--primary-color)' }}>Submit Intention</h3>
              <p style={{ marginTop: '1rem', color: '#ddd' }}>We are a community. Let us know how we can pray for you today.</p>
              <form onSubmit={handleSubmit} style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <input 
                  type="text" 
                  placeholder="Your Name (Optional)" 
                  value={intention.name}
                  onChange={e => setIntention({...intention, name: e.target.value})}
                  style={{ padding: '0.8rem', borderRadius: '5px', border: 'none', fontFamily: 'var(--font-main)' }} 
                />
                <textarea 
                  placeholder="Your Prayer Intention *" 
                  rows="4" 
                  value={intention.request}
                  onChange={e => setIntention({...intention, request: e.target.value})}
                  style={{ padding: '0.8rem', borderRadius: '5px', border: 'none', resize: 'vertical', fontFamily: 'var(--font-main)' }}
                ></textarea>
                <button 
                  type="submit" 
                  disabled={loading}
                  style={{ 
                    padding: '0.8rem', 
                    background: loading ? '#ccc' : 'var(--primary-color)', 
                    color: loading ? '#666' : '#fff', 
                    border: 'none', 
                    borderRadius: '5px', 
                    fontWeight: 'bold', 
                    cursor: loading ? 'not-allowed' : 'pointer', 
                    fontSize: '1.1rem',
                    transition: 'background 0.3s'
                  }}
                >
                  {loading ? 'Submitting...' : 'Submit Request'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Toast Notification */}
      {toast && (
        <div className="fade-in" style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          background: toast.type === 'success' ? '#2e7d32' : '#d32f2f',
          color: 'white',
          padding: '1rem 2rem',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          zIndex: 3000,
          fontWeight: 'bold'
        }}>
          {toast.message}
        </div>
      )}

    </>
  );
}
