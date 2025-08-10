import React, { useState } from 'react';
import Home from './pages/Home.jsx';
import MerchantForm from './pages/MerchantForm.jsx';
import OfferForm from './pages/OfferForm.jsx';
import UserForm from './pages/UserForm.jsx';  // Importa UserForm

export default function App() {
  const [page, setPage] = useState('home');

  return (
    <div style={{ padding: '20px' }}>
      <nav style={{ marginBottom: '20px' }}>
        <button onClick={() => setPage('home')}>Ver Ofertas</button>{' '}
        <button onClick={() => setPage('merchant')}>Crear Merchant</button>{' '}
        <button onClick={() => setPage('offer')}>Crear Oferta</button>{' '}
        <button onClick={() => setPage('user')}>Crear Usuario</button> {/* Nuevo botón */}
      </nav>

      {page === 'home' && <Home />}
      {page === 'merchant' && <MerchantForm />}
      {page === 'offer' && <OfferForm />}
      {page === 'user' && <UserForm />} {/* Renderizado UserForm */}
    </div>
  );
}


