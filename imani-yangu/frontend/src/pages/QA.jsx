import { useState } from 'react';

export default function QA() {
  const [formData, setFormData] = useState({ name: '', email: '', question: '' });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.question || !formData.email) {
      setToast({ type: 'error', message: 'Email and Question are required.' });
      setTimeout(() => setToast(null), 3000);
      return;
    }
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setToast({ type: 'success', message: 'Your question has been securely submitted to our moderation team!' });
      setFormData({ name: '', email: '', question: '' });
      setTimeout(() => setToast(null), 4000);
    }, 1500);
  };

  return (
    <>
      <section className="hero hero-rosary">
        <div className="hero-overlay fade-in">
          <h1>Youth Q&A</h1>
          <p>Honest answers to real questions.</p>
        </div>
      </section>
      <section className="section bg-light">
        <div className="container text-center">
          <h2 className="section-title">Questions about Faith</h2>
          <p className="section-text">
            We know you have questions. This section is designed to provide clear, charitable, and orthodox answers.
          </p>
          <div className="card" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'left', padding: '3rem' }}>
            <h3 className="card-title" style={{ marginBottom: '1.5rem', borderBottom: '2px solid var(--primary-color)', paddingBottom: '0.5rem' }}>Ask A Priest</h3>
            <p style={{ marginBottom: '2rem', color: '#555' }}>Have a burning theological question or need spiritual guidance? Anonymously submit your question and our team of priests will answer it in upcoming sessions.</p>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <input 
                  type="text" 
                  placeholder="Your Name (Optional)" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  style={{ flex: '1', padding: '1rem', borderRadius: '8px', border: '1px solid #ccc', outlineColor: 'var(--primary-color)', fontFamily: 'var(--font-main)' }} 
                />
                <input 
                  type="email" 
                  placeholder="Your Email *" 
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  style={{ flex: '1', padding: '1rem', borderRadius: '8px', border: '1px solid #ccc', outlineColor: 'var(--primary-color)', fontFamily: 'var(--font-main)' }} 
                />
              </div>
              <textarea 
                placeholder="What is your question? *" 
                rows="5" 
                value={formData.question}
                onChange={e => setFormData({...formData, question: e.target.value})}
                style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #ccc', outlineColor: 'var(--primary-color)', resize: 'vertical', fontFamily: 'var(--font-main)' }}
              ></textarea>
              <button 
                type="submit" 
                disabled={loading}
                style={{ 
                  padding: '1rem', 
                  background: loading ? '#ccc' : 'var(--secondary-color)', 
                  color: '#fff', 
                  border: 'none', 
                  borderRadius: '8px', 
                  fontWeight: 'bold', 
                  cursor: loading ? 'not-allowed' : 'pointer', 
                  fontSize: '1.1rem',
                  transition: 'background 0.3s'
                }}
              >
                {loading ? 'Submitting...' : 'Submit Question'}
              </button>
            </form>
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
