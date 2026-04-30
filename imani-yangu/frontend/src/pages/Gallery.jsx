import React from 'react';

const holyPlaces = [
  { id: 1, name: "St. Peter's Basilica, Vatican City", url: "https://images.unsplash.com/photo-1548678912-41f2375833ff?auto=format&fit=crop&q=80&w=1000", description: "The largest church in the world and center of the Catholic faith." },
  { id: 2, name: "The Sistine Chapel, Vatican", url: "https://images.unsplash.com/photo-1541014168050-482a46643666?auto=format&fit=crop&q=80&w=1000", description: "Famous for Michelangelo's breathtaking ceiling frescoes." },
  { id: 3, name: "Notre-Dame de Paris, France", url: "https://images.unsplash.com/photo-1478147427282-58a87a120781?auto=format&fit=crop&q=80&w=1000", description: "A masterpiece of French Gothic architecture." },
  { id: 4, name: "Church of the Holy Sepulchre, Jerusalem", url: "https://images.unsplash.com/photo-1512100356132-db735f42799c?auto=format&fit=crop&q=80&w=1000", description: "The site of the crucifixion and resurrection of Jesus." },
  { id: 5, name: "Sagrada Família, Spain", url: "https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?auto=format&fit=crop&q=80&w=1000", description: "Gaudi's iconic and unfinished basilica in Barcelona." },
  { id: 6, name: "Basilica of St. Francis of Assisi, Italy", url: "https://images.unsplash.com/photo-1549645233-6625867a57a4?auto=format&fit=crop&q=80&w=1000", description: "The mother church of the Franciscan Order." },
  { id: 7, name: "Sanctuary of Our Lady of Lourdes, France", url: "https://images.unsplash.com/photo-1574006112349-27083049b0ff?auto=format&fit=crop&q=80&w=1000", description: "A major place of pilgrimage and miraculous healing." },
  { id: 8, name: "Sanctuary of Our Lady of Fátima, Portugal", url: "https://images.unsplash.com/photo-1549443229-4d2be3304910?auto=format&fit=crop&q=80&w=1000", description: "Dedicated to the apparitions of Mary in 1917." },
  { id: 9, name: "Cologne Cathedral, Germany", url: "https://images.unsplash.com/photo-1533421644741-4829377cd020?auto=format&fit=crop&q=80&w=1000", description: "A monument of German Catholicism and Gothic architecture." },
  { id: 10, name: "Basilica of Our Lady of Guadalupe, Mexico", url: "https://images.unsplash.com/photo-1629813587446-24e0b3c6628b?auto=format&fit=crop&q=80&w=1000", description: "The most visited Catholic shrine in the world." },
  { id: 11, name: "Milan Cathedral (Duomo), Italy", url: "https://images.unsplash.com/photo-1520106212299-d99c443e4568?auto=format&fit=crop&q=80&w=1000", description: "The impressive white marble cathedral of Milan." },
  { id: 12, name: "Chartres Cathedral, France", url: "https://images.unsplash.com/photo-1558230551-0a4da49e54d6?auto=format&fit=crop&q=80&w=1000", description: "Renowned for its incredible stained glass windows." },
  { id: 13, name: "St. Patrick's Cathedral, New York", url: "https://images.unsplash.com/photo-1542401886-65d6c60db275?auto=format&fit=crop&q=80&w=1000", description: "A landmark of Catholic faith in the heart of NYC." },
  { id: 14, name: "Monastery of Montserrat, Spain", url: "https://images.unsplash.com/photo-1544075176-9286eb710174?auto=format&fit=crop&q=80&w=1000", description: "A mountaintop abbey home to the Black Madonna." },
  { id: 15, name: "Basilica of the National Shrine, USA", url: "https://images.unsplash.com/photo-1581404100523-c35767b09339?auto=format&fit=crop&q=80&w=1000", description: "The largest Catholic church in North America." },
  { id: 16, name: "Canterbury Cathedral, UK", url: "https://images.unsplash.com/photo-1534067783941-51c9c23eccfd?auto=format&fit=crop&q=80&w=1000", description: "An ancient center of English Christianity." },
  { id: 17, name: "Florence Cathedral, Italy", url: "https://images.unsplash.com/photo-1528114039593-4366cc08227d?auto=format&fit=crop&q=80&w=1000", description: "Crowned by Brunelleschi's magnificent dome." },
  { id: 18, name: "Sacre-Coeur, France", url: "https://images.unsplash.com/photo-1503917988258-f87a78e3c995?auto=format&fit=crop&q=80&w=1000", description: "The 'White Basilica' overlooking Paris." },
  { id: 19, name: "Mont Saint-Michel Abbey, France", url: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&q=80&w=1000", description: "A gravity-defying medieval abbey on a tidal island." },
  { id: 20, name: "Knock Shrine, Ireland", url: "https://images.unsplash.com/photo-1587588354456-ae376af71a25?auto=format&fit=crop&q=80&w=1000", description: "The site of a heavenly apparition in 1879." }
];

export default function Gallery() {
  return (
    <>
      <section className="hero" style={{ background: 'linear-gradient(135deg, var(--primary-color), var(--primary-dark))', height: '45vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
        <div className="hero-overlay fade-in">
          <h1>Sacred Gallery</h1>
          <p>Windows into the Divine: Holy Places Around the World.</p>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <p className="section-text" style={{ marginBottom: '3rem' }}>
            Explore the beauty of God's dwelling places on earth, from the heart of the Vatican to the far reaches of the world.
          </p>

          <div className="grid-container" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
            {holyPlaces.map((place, idx) => (
              <div key={place.id} className="card fade-in" style={{ animationDelay: `${(idx % 10) * 0.1}s`, padding: '0', overflow: 'hidden' }}>
                <div style={{ position: 'relative', overflow: 'hidden', height: '250px' }}>
                  <img 
                    src={place.url} 
                    alt={place.name} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} 
                    onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                  />
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <h3 className="card-title" style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--primary-color)' }}>{place.name}</h3>
                  <p style={{ fontSize: '0.95rem', color: '#666', lineHeight: '1.4' }}>{place.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
