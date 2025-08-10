import React, { useEffect, useState } from 'react';
import { getOffers } from '../services/api';

export default function Home() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOffers()
      .then(res => {
        setOffers(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="container"><p>Cargando...</p></div>;

  return (
    <div className="container">
      <h1>Ofertas cercanas</h1>
      {offers.length === 0 && <p>No hay ofertas ahora mismo</p>}
      <div className="offers-grid">
        {offers.map(o => (
          <div key={o._id} className="offer-card">
            {/* Si tenés campo image, mostrala */}
            {o.image && (
              <img src={o.image} alt={o.title} />
            )}
            <h3>{o.title}</h3>
            <p>{o.description}</p>
            <p>
              Precio: <strong>{o.price} GS</strong> (Antes: {o.originalPrice} GS)
            </p>
            <p>Local: {o.merchant?.name || 'Desconocido'}</p>
            <button>Ver oferta</button>
          </div>
        ))}
      </div>
    </div>
  );
}
