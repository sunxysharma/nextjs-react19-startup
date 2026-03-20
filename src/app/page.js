import Link from 'next/link';

export default function Home() {
  return (
    <div style={styles.container}>
      <h1>Welcome to My App 🚀</h1>

      <div style={styles.links}>
        <Link href="/login">
          <button style={styles.btn}>Login</button>
        </Link>

        <Link href="/register">
          <button style={styles.btn}>Register</button>
        </Link>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: 'center',
    marginTop: '100px',
  },
  links: {
    marginTop: '20px',
  },
  btn: {
    margin: '10px',
    padding: '10px 20px',
    fontSize: '16px',
    cursor: 'pointer',
  },
};