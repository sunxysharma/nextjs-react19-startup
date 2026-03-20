import Link from 'next/link';

export default function DashboardLayout({ children }) {
  return (
    <div style={styles.container}>
      
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <h2>MyApp</h2>

        <Link href="/dashboard">Dashboard</Link>
        <Link href="/users">Users</Link>
      </aside>

      {/* Main */}
      <div style={styles.main}>
        <header style={styles.header}>
          <h3>Dashboard Panel</h3>
        </header>

        <div style={styles.content}>
          {children}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    height: '100vh',
  },
  sidebar: {
    width: '200px',
    background: '#111',
    color: '#fff',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  main: {
    flex: 1,
  },
  header: {
    padding: '15px',
    background: '#eee',
  },
  content: {
    padding: '20px',
  },
};