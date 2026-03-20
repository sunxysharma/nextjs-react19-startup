'use client';

import { useState } from 'react';

export default function Register() {
  const [form, setForm] = useState({});

  const handleSubmit = async () => {
    await fetch('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(form),
    });

    alert('Registered!');
  };

  return (
    <div style={styles.container}>
      <h2>Register</h2>

      <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input type="password" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} />

      <button onClick={handleSubmit}>Register</button>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    width: '300px',
    margin: '50px auto',
  },
};