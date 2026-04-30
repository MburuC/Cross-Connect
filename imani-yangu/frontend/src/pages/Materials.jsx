export default function Materials() {
  const resources = [
    {
      category: "Documents & Encyclicals",
      items: [
        { title: "Catechism of the Catholic Church", link: "https://www.vatican.va/archive/ENG0015/_INDEX.HTM", desc: "The definitive compilation of Catholic doctrine." },
        { title: "Christus Vivit (Christ is Alive)", link: "https://www.vatican.va/content/francesco/en/apost_exhortations/documents/papa-francesco_esortazione-ap_20190325_christus-vivit.html", desc: "Pope Francis' beautiful letter directly to young people." },
        { title: "Laudato Si'", link: "https://www.vatican.va/content/francesco/en/encyclicals/documents/papa-francesco_20150524_enciclica-laudato-si.html", desc: "Encyclical on care for our common home." }
      ]
    },
    {
      category: "Apologetics & Learning",
      items: [
        { title: "Catholic Answers", link: "https://www.catholic.com/", desc: "The world's largest database of common questions about the Catholic faith." },
        { title: "BIBLE IN A YEAR Podcast", link: "https://media.ascensionpress.com/category/ascension-podcasts/bibleinayear/", desc: "Fr. Mike Schmitz reads through the entire Bible in 365 days." },
        { title: "Word on Fire", link: "https://www.wordonfire.org/", desc: "Bishop Robert Barron's incredibly engaging resources on theology and culture." }
      ]
    },
    {
      category: "Free Catholic Books (PDF)",
      items: [
        { title: "Story of a Soul", link: "https://www.gutenberg.org/ebooks/16772", desc: "The Autobiography of St. Therese of Lisieux." },
        { title: "The Confessions", link: "https://www.gutenberg.org/ebooks/3296", desc: "By St. Augustine. One of the greatest spiritual writings of all time." },
        { title: "Introduction to the Devout Life", link: "https://www.ccel.org/ccel/desales/devout_life.html", desc: "St. Francis de Sales' classic guide to living a holy life in the everyday world." }
      ]
    }
  ];

  return (
    <>
      <section className="hero hero-saints" style={{ filter: 'hue-rotate(30deg)' }}>
        <div className="hero-overlay fade-in" style={{ padding: '3rem', borderRadius: '15px' }}>
          <h1>Faith Materials</h1>
          <p>Equip yourself with the treasures of the Catholic tradition.</p>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <p className="section-text" style={{ marginBottom: '3rem' }}>
            We've curated a list of essential documents, websites, and books to help you grow deeper in your understanding of the faith.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {resources.map((section, idx) => (
              <div key={idx}>
                <h2 style={{ fontSize: '2rem', color: 'var(--primary-color)', marginBottom: '1.5rem', borderBottom: '3px solid var(--secondary-color)', paddingBottom: '0.5rem', display: 'inline-block' }}>
                  {section.category}
                </h2>
                <div className="grid-container" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                  {section.items.map((item, i) => (
                    <a 
                      key={i}
                      href={item.link} 
                      target="_blank" 
                      rel="noreferrer"
                      className="card clickable fade-in" 
                      style={{ animationDelay: `${i * 0.1}s`, textDecoration: 'none', color: 'inherit', borderTop: '4px solid var(--primary-color)' }}
                    >
                      <h3 className="card-title" style={{ fontSize: '1.3rem' }}>{item.title}</h3>
                      <p style={{ marginTop: '1rem', color: '#555', lineHeight: '1.5' }}>{item.desc}</p>
                      <span style={{ display: 'inline-block', marginTop: '1rem', color: 'var(--secondary-color)', fontWeight: 'bold' }}>Access Resource &rarr;</span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
