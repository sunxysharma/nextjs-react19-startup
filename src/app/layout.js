import Link from 'next/link';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav style={styles.nav}>
          <h2>MyApp</h2>

          <div>
            <Link href="/">Home</Link>
            <Link href="/login" style={styles.link}>Login</Link>
            <Link href="/register" style={styles.link}>Register</Link>
          </div>
        </nav>

        <main style={styles.main}>{children}</main>
      </body>
    </html>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '15px 30px',
    background: '#222',
    color: '#fff',
  },
  link: {
    marginLeft: '15px',
    color: '#fff',
    textDecoration: 'none',
  },
  main: {
    padding: '20px',
  },
};