import React, { useState } from 'react';
import { api } from '../services/api';

export default function UserForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await api.post('/users', { name, email, password });
      setMessage(`Usuario creado: ${res.data.name || '(sin nombre)'} (${res.data.email})`);
      setName('');
      setEmail('');
      setPassword('');
    } catch (error) {
      setMessage(error.response?.data?.error || 'Error al crear usuario');
      console.error(error);
    }
  };

  return (
    <div>
      <h2>Crear Usuario</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: '400px' }}>
        <label>Nombre (opcional):</label><br />
        <input value={name} onChange={e => setName(e.target.value)} /><br />
        <label>Email (requerido):</label><br />
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required /><br />
        <label>Contraseña (requerida):</label><br />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} required /><br /><br />
        <button type="submit">Crear Usuario</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}
