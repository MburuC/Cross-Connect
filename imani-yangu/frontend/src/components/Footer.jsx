export default function Footer() {
  return (
    <footer style={{
      textAlign: 'center',
      padding: '4rem 0',
      backgroundColor: 'var(--bg-color)',
      color: 'var(--text-muted)',
      marginTop: 'auto',
      borderTop: '1px solid rgba(212, 175, 55, 0.1)'
    }}>
      <p>&copy; {new Date().getFullYear()} Cross Connect. Modern Faith Fellowship.</p>
      <p style={{ marginTop: '0.8rem', color: 'var(--primary-color)', fontSize: '0.9rem', letterSpacing: '1px' }}>
        Inspired by Blessed Carlo Acutis
      </p>
    </footer>
  );
}
