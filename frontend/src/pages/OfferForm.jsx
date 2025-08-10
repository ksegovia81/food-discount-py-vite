import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

export default function OfferForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [originalPrice, setOriginalPrice] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [merchantId, setMerchantId] = useState('');
  const [merchants, setMerchants] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    // Cargar merchants para seleccionar
    api.get('/merchants')
      .then(res => setMerchants(res.data))
      .catch(() => setMerchants([]));
  }, []);

  const handleSubmit = async e => {
    e.preventDefault();
    if (!merchantId) {
      setMessage('Seleccioná un merchant primero');
      return;
    }
    try {
      const res = await api.post('/offers', {
        title,
        description,
        price: Number(price),
        originalPrice: Number(originalPrice),
        pickupTime,
        merchant: merchantId
      });
      setMessage(`Oferta creada con ID: ${res.data._id}`);
      setTitle('');
      setDescription('');
      setPrice('');
      setOriginalPrice('');
      setPickupTime('');
      setMerchantId('');
    } catch (error) {
      setMessage('Error al crear oferta');
      console.error(error);
    }
  };

  return (
    <div>
      <h2>Crear Nueva Oferta</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: '400px' }}>
        <label>Título:</label><br />
        <input value={title} onChange={e => setTitle(e.target.value)} required /><br />
        <label>Descripción:</label><br />
        <textarea value={description} onChange={e => setDescription(e.target.value)} /><br />
        <label>Precio:</label><br />
        <input
          type="number"
          value={price}
          onChange={e => setPrice(e.target.value)}
          required
        /><br />
        <label>Precio original:</label><br />
        <input
          type="number"
          value={originalPrice}
          onChange={e => setOriginalPrice(e.target.value)}
        /><br />
        <label>Horario de recogida:</label><br />
        <input value={pickupTime} onChange={e => setPickupTime(e.target.value)} /><br />
        <label>Merchant:</label><br />
        <select value={merchantId} onChange={e => setMerchantId(e.target.value)} required>
          <option value="">-- Seleccioná un merchant --</option>
          {merchants.map(m => (
            <option key={m._id} value={m._id}>{m.name}</option>
          ))}
        </select><br /><br />
        <button type="submit">Crear Oferta</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

