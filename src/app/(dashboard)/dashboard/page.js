export default function Dashboard() {
  return (
    <div style={styles.grid}>
      <div style={styles.card}>
        <h3>Total Users</h3>
        <p>10</p>
      </div>

      <div style={styles.card}>
        <h3>Active Users</h3>
        <p>8</p>
      </div>

      <div style={styles.card}>
        <h3>Admin</h3>
        <p>2</p>
      </div>
    </div>
  );
}

const styles = {
  grid: {
    display: 'flex',
    gap: '20px',
  },
  card: {
    padding: '20px',
    background: '#fff',
    border: '1px solid #ddd',
    borderRadius: '10px',
    width: '200px',
  },
};