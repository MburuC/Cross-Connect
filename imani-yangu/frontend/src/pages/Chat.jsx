import { useState } from 'react';

export default function Chat() {
  const [messages, setMessages] = useState([
    { id: 1, user: 'Admin', text: 'Welcome to the Cross Connect Youth Forum! Keep discussions charitable and faithful.', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) },
    { id: 2, user: 'John M.', text: 'Does anyone want to join a virtual rosary tonight at 8 PM?', time: new Date(Date.now() - 3600000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) },
    { id: 3, user: 'Sarah K.', text: 'I am in! See you then.', time: new Date(Date.now() - 1800000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) },
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [username, setUsername] = useState('Guest Youth');

  const handleSend = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    
    const msg = {
      id: Date.now(),
      user: username,
      text: newMessage,
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    };
    
    setMessages([...messages, msg]);
    setNewMessage('');
  };

  return (
    <>
      <section className="hero" style={{ background: 'linear-gradient(135deg, var(--primary-color), var(--primary-dark))', height: '40vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
        <div className="hero-overlay fade-in" style={{ padding: '3rem', borderRadius: '15px' }}>
          <h1 style={{ color: '#fff' }}>Faith Fellowship Forum</h1>
          <p style={{ color: '#fff' }}>Connect, chat, and pray together with other Catholic youths.</p>
        </div>
      </section>

      <section className="section bg-light" style={{ minHeight: '60vh' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          
          <div className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', height: '600px' }}>
            
            <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <label style={{ fontWeight: 'bold' }}>Chatting as:</label>
              <input 
                type="text" 
                value={username} 
                onChange={e => setUsername(e.target.value)}
                style={{ padding: '0.5rem', borderRadius: '5px', border: '1px solid #ccc', fontFamily: 'var(--font-main)' }}
              />
            </div>

            <div style={{ 
                flex: 1, 
                backgroundColor: '#f9f9f9', 
                borderRadius: '10px', 
                padding: '1rem', 
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                border: '1px solid #eee'
              }}
            >
              {messages.map(msg => (
                <div key={msg.id} style={{ 
                  alignSelf: msg.user === username ? 'flex-end' : 'flex-start',
                  backgroundColor: msg.user === username ? 'var(--primary-color)' : '#fff',
                  color: msg.user === username ? '#fff' : '#333',
                  padding: '1rem',
                  borderRadius: '15px',
                  maxWidth: '70%',
                  boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
                  border: msg.user === username ? 'none' : '1px solid #eee'
                }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '0.3rem', color: msg.user === username ? '#e0e0e0' : 'var(--primary-color)' }}>
                    {msg.user} <span style={{ fontWeight: 'normal', opacity: 0.8, marginLeft: '0.5rem' }}>{msg.time}</span>
                  </div>
                  <div style={{ lineHeight: '1.4' }}>{msg.text}</div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSend} style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <input 
                type="text" 
                placeholder="Type your message..." 
                value={newMessage}
                onChange={e => setNewMessage(e.target.value)}
                style={{ flex: 1, padding: '1rem', borderRadius: '30px', border: '1px solid #ccc', fontFamily: 'var(--font-main)' }}
              />
              <button 
                type="submit" 
                style={{ 
                  padding: '0 2rem', 
                  borderRadius: '30px', 
                  backgroundColor: 'var(--secondary-color)', 
                  color: '#fff', 
                  border: 'none',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                Send
              </button>
            </form>

          </div>
        </div>
      </section>
    </>
  );
}
