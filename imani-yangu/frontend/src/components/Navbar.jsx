import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar" style={styles.navbar}>
      <div style={styles.logoContainer}>
        <Link to="/" style={styles.logoLink}>
          <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="40" fill="url(#halo)" fillOpacity="0.1" />
            <defs>
              <radialGradient id="halo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--primary-color)" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
            </defs>
            <rect x="46" y="15" width="8" height="70" rx="4" fill="var(--primary-color)" />
            <rect x="25" y="35" width="50" height="8" rx="4" fill="var(--primary-color)" />
            <path d="M50 45 C55 40 65 35 75 35 C70 40 65 50 60 55 C65 60 75 65 80 75 C70 75 60 70 55 65 C50 70 45 80 35 85 C35 75 40 65 45 60 C40 55 30 50 25 40 C35 40 45 45 50 50 Z" fill="var(--text-color)" fillOpacity="0.9" />
          </svg>
          <div style={styles.logoText}>
            <span style={styles.brandMain}>CROSS</span>
            <span style={styles.brandSub}>CONNECT</span>
          </div>
        </Link>
      </div>

      <nav style={styles.nav}>
        <ul style={styles.ul}>
          <li><Link to="/" style={styles.a}>Home</Link></li>
          <li><Link to="/history" style={styles.a}>History</Link></li>
          <li><Link to="/eucharist" style={styles.a}>Eucharist</Link></li>
          <li><Link to="/readings" style={styles.a}>Readings</Link></li>
          <li><Link to="/sacraments" style={styles.a}>Sacraments</Link></li>
          <li><Link to="/prayers" style={styles.a}>Prayers</Link></li>
          <li><Link to="/saints" style={styles.a}>Saints</Link></li>
          <li><Link to="/rosary" style={styles.a}>Rosary</Link></li>
          <li><Link to="/prayer-wall" style={styles.a}>Prayer Wall</Link></li>
          <li><Link to="/candle-lighting" style={styles.a}>Candle Room</Link></li>
          <li><Link to="/qa" style={styles.a}>Q&A</Link></li>
          <li><Link to="/chat" style={styles.a}>Forum</Link></li>
          <li><Link to="/materials" style={styles.a}>Books</Link></li>
          <li><Link to="/gallery" style={styles.a}>Gallery</Link></li>
        </ul>
      </nav>
    </header>
  );
}

const styles = {
  navbar: {
    height: '80px',
    position: 'sticky',
    top: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid rgba(0, 35, 102, 0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 5%',
    zIndex: 1000,
    boxShadow: 'var(--shadow)'
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center'
  },
  logoLink: {
    textDecoration: 'none',
    color: 'inherit',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  },
  logoText: {
    display: 'flex',
    flexDirection: 'column',
    lineHeight: 1
  },
  brandMain: {
    fontSize: '1.2rem',
    fontWeight: '800',
    fontFamily: 'var(--font-heading)',
    letterSpacing: '1px',
    color: 'var(--primary-color)'
  },
  brandSub: {
    fontSize: '0.7rem',
    fontWeight: '600',
    letterSpacing: '2px',
    color: 'var(--secondary-color)'
  },
  ul: {
    listStyle: 'none',
    display: 'flex',
    gap: '1.2rem'
  },
  a: {
    color: 'var(--text-color)',
    textDecoration: 'none',
    fontSize: '0.9rem',
    fontWeight: '600',
    transition: 'var(--transition)',
    padding: '0.5rem 0'
  }
};
