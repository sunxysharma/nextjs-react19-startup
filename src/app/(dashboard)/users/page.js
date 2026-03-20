async function getUsers() {
const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/users`);
  return res.json();
}

export default async function Users() {
  const users = await getUsers();

  return (
    <div>
      <h2>Users List</h2>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '20px',
  },
};