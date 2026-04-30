import React from 'react';

const sacraments = [
  {
    id: 1,
    name: "Baptism",
    icon: "🌊",
    title: "Sacrament of Initiation",
    description: "The basis of the whole Christian life, the gateway to life in the Spirit, and the door which gives access to the other sacraments. Through Baptism we are freed from sin and reborn as sons of God.",
    matter: "Water, immersion or pouring.",
    form: "I baptize you in the name of the Father, and of the Son, and of the Holy Spirit."
  },
  {
    id: 2,
    name: "Confirmation",
    icon: "🕊️",
    title: "Sacrament of Initiation",
    description: "Perfects Baptismal grace; it is the sacrament which gives the Holy Spirit in order to root us more deeply in the divine filiation, incorporate us more firmly into Christ, and strengthen our bond with the Church.",
    matter: "Chrism oil (myron) and laying on of hands.",
    form: "Be sealed with the Gift of the Holy Spirit."
  },
  {
    id: 3,
    name: "Eucharist",
    icon: "🍞",
    title: "Sacrament of Initiation",
    description: "The 'source and summit of the Christian life.' The Eucharist is the efficacious sign and sublime cause of that communion in the divine life and that unity of the People of God by which the Church is kept in being.",
    matter: "Wheat bread and grape wine.",
    form: "This is my Body... This is the chalice of my Blood."
  },
  {
    id: 4,
    name: "Penance (Confession)",
    icon: "🙌",
    title: "Sacrament of Healing",
    description: "Through this sacrament, the faithful obtain pardon from God's mercy for the offense committed against him, and are, at the same time, reconciled with the Church which they have wounded by their sins.",
    matter: "The acts of the penitent: contrition, confession, and satisfaction.",
    form: "I absolve you from your sins in the name of the Father, and of the Son, and of the Holy Spirit."
  },
  {
    id: 5,
    name: "Anointing of the Sick",
    icon: "🌿",
    title: "Sacrament of Healing",
    description: "The whole Church commends those who are ill to the suffering and glorified Lord, that he may raise them up and save them. It gives strength, peace, and courage to overcome the difficulties that go with the condition of serious illness.",
    matter: "Oil of the Sick.",
    form: "Through this holy anointing may the Lord in his love and mercy help you with the grace of the Holy Spirit."
  },
  {
    id: 6,
    name: "Matrimony",
    icon: "💍",
    title: "Sacrament of Service",
    description: "The matrimonial covenant, by which a man and a woman establish between themselves a partnership of the whole of life, is by its nature ordered toward the good of the spouses and the procreation and education of offspring.",
    matter: "The mutual consent of the partners and the consummation of the marriage.",
    form: "The exchange of wedding vows."
  },
  {
    id: 7,
    name: "Holy Orders",
    icon: "✝️",
    title: "Sacrament of Service",
    description: "The sacrament through which the mission entrusted by Christ to his apostles continues to be exercised in the Church until the end of time: thus it is the sacrament of apostolic ministry.",
    matter: "Laying on of hands by the Bishop.",
    form: "The consecratory prayer of the Bishop."
  }
];

export default function Sacraments() {
  return (
    <>
      <section className="hero" style={{ background: 'linear-gradient(135deg, var(--primary-color), var(--primary-dark))', height: '40vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
        <div className="hero-overlay fade-in">
          <h1>The Seven Sacraments</h1>
          <p>Outward signs of inward grace, instituted by Christ.</p>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <p className="section-text" style={{ marginBottom: '3rem' }}>
            Sacraments are 'powers that come forth' from the Body of Christ, which is ever-living and life-giving. They are actions of the Holy Spirit at work in his Body, the Church.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {sacraments.map((s, idx) => (
              <div key={s.id} className="card fade-in" style={{ animationDelay: `${idx * 0.1}s`, display: 'flex', gap: '2rem', flexWrap: 'wrap', borderLeft: '8px solid var(--secondary-color)' }}>
                <div style={{ fontSize: '4rem', display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: '100px' }}>
                  {s.icon}
                </div>
                <div style={{ flex: 1, minWidth: '300px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '1rem' }}>
                    <h2 style={{ color: 'var(--primary-color)', fontSize: '1.8rem', margin: 0 }}>{idx + 1}. {s.name}</h2>
                    <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--secondary-color)', textTransform: 'uppercase', letterSpacing: '1px' }}>{s.title}</span>
                  </div>
                  <p style={{ marginTop: '1rem', fontSize: '1.1rem', lineHeight: '1.6', color: '#333' }}>{s.description}</p>
                  
                  <div style={{ marginTop: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', padding: '1rem', background: 'rgba(255, 215, 0, 0.05)', borderRadius: '10px', border: '1px solid var(--secondary-light)' }}>
                    <div>
                      <strong style={{ display: 'block', color: 'var(--primary-dark)', fontSize: '0.85rem', textTransform: 'uppercase' }}>Essential Matter</strong>
                      <span style={{ fontSize: '1rem' }}>{s.matter}</span>
                    </div>
                    <div>
                      <strong style={{ display: 'block', color: 'var(--primary-dark)', fontSize: '0.85rem', textTransform: 'uppercase' }}>Sacramental Form</strong>
                      <span style={{ fontSize: '1rem', fontStyle: 'italic' }}>"{s.form}"</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
