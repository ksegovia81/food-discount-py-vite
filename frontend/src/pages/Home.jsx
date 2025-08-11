import React, { useEffect, useState } from 'react';
import { getOffers } from '../services/api';

const styles = {
  container: {
    maxWidth: '960px',
    margin: '0 auto',
    padding: '20px',
    textAlign: 'center',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  header: {
    marginBottom: '40px',
  },
  title: {
    fontSize: '2.8rem',
    color: '#2d8659',
    fontWeight: '800',
    marginBottom: '10px',
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#4a4a4a',
    fontStyle: 'italic',
    marginBottom: '5px',
  },
  offersGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '24px',
  },
  offerCard: {
    backgroundColor: '#fff',
    borderRadius: '24px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    transition: 'transform 0.3s ease',
    cursor: 'pointer',
  },
  offerCardHover: {
    transform: 'scale(1.05)',
  },
  offerImage: {
    width: '100%',
    height: '160px',
    objectFit: 'cover',
    borderRadius: '16px',
    marginBottom: '15px',
  },
  offerTitle: {
    fontSize: '1.3rem',
    fontWeight: '700',
    color: '#2d8659',
    marginBottom: '12px',
  },
  offerDescription: {
    flexGrow: 1,
    color: '#555',
    marginBottom: '15px',
  },
  priceText: {
    fontWeight: '700',
    marginBottom: '10px',
  },
  originalPrice: {
    textDecoration: 'line-through',
    color: '#aaa',
    marginRight: '10px',
  },
  merchantName: {
    fontSize: '0.9rem',
    color: '#888',
    marginBottom: '15px',
  },
  button: {
    backgroundColor: '#46b16a',
    color: '#fff',
    border: 'none',
    borderRadius: '30px',
    padding: '12px 20px',
    fontWeight: '700',
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  },
  buttonHover: {
    backgroundColor: '#389151',
  },
};

export default function Home() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [buttonHoveredIndex, setButtonHoveredIndex] = useState(null);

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

  if (loading) return <div style={styles.container}><p>Cargando ofertas...</p></div>;

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>FOOD RESCUE PARAGUAY</h1>
        <p style={styles.subtitle}>
          Tus tiendas de descuento con un click. Aprovecha los sensacionales descuentos de tus locales gastronómicos favoritos.
        </p>
        <p style={styles.subtitle}>
          Ingresa a un mundo de delicias a precios increíbles y ayuda a reducir el desperdicio de comida.
        </p>
      </header>

      <h2 style={{ ...styles.title, fontSize: '2rem', marginBottom: '30px' }}>Ofertas cercanas</h2>

      {offers.length === 0 ? (
        <p>No hay ofertas disponibles en este momento. ¡Vuelve pronto!</p>
      ) : (
        <div style={styles.offersGrid}>
          {offers.map((o, i) => (
            <div
              key={o._id}
              style={{
                ...styles.offerCard,
                ...(hoveredIndex === i ? styles.offerCardHover : {}),
              }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {o.image && <img src={o.image} alt={o.title} style={styles.offerImage} />}
              <h3 style={styles.offerTitle}>{o.title}</h3>
              <p style={styles.offerDescription}>{o.description}</p>
              <p style={styles.priceText}>
                <span style={styles.originalPrice}>{o.originalPrice} GS</span>
                <span>{o.price} GS</span>
              </p>
              <p style={styles.merchantName}>Local: {o.merchant?.name || 'Desconocido'}</p>
              <button
                style={{
                  ...styles.button,
                  ...(buttonHoveredIndex === i ? styles.buttonHover : {}),
                }}
                onMouseEnter={() => setButtonHoveredIndex(i)}
                onMouseLeave={() => setButtonHoveredIndex(null)}
              >
                Ver oferta
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
