import React, { useState } from 'react';
import { api } from '../services/api';

export default function MerchantForm() {
  const [name, setName] = React.useState('');
  const [address, setAddress] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [message, setMessage] = React.useState('');

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await api.post('/merchants', { name, address, phone });
      setMessage(`Merchant creado con ID: ${res.data._id}`);
      setName('');
      setAddress('');
      setPhone('');
    } catch (error) {
      setMessage('Error al crear merchant');
      console.error(error);
    }
  };

  return (
    <div>
      <h2>Crear Nuevo Merchant</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: '400px' }}>
        <label>Nombre:</label><br />
        <input value={name} onChange={e => setName(e.target.value)} required /><br />
        <label>Dirección:</label><br />
        <input value={address} onChange={e => setAddress(e.target.value)} /><br />
        <label>Teléfono:</label><br />
        <input value={phone} onChange={e => setPhone(e.target.value)} /><br /><br />
        <button type="submit">Crear Merchant</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

