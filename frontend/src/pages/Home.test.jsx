// src/pages/Home.test.jsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import Home from './Home';

// Mock del módulo api para controlar la data que devuelve getOffers
jest.mock('../services/api', () => ({
  getOffers: () => Promise.resolve({
    data: [
      {
        _id: '1',
        title: 'Oferta Test',
        description: 'Descripción de prueba',
        price: 1000,
        originalPrice: 1500,
        merchant: { name: 'Local Test' },
        image: '',
      }
    ]
  }),
}));

test('muestra el título y una oferta', async () => {
  render(<Home />);

  // Esperamos que muestre el texto "Cargando..."
  expect(screen.getByText(/cargando/i)).toBeInTheDocument();

  // Esperamos que aparezca el título "Ofertas cercanas"
  const title = await screen.findByText(/ofertas cercanas/i);
  expect(title).toBeInTheDocument();

  // Esperamos que aparezca la oferta mockeada
  const offerTitle = await screen.findByText('Oferta Test');
  expect(offerTitle).toBeInTheDocument();

  const merchantName = await screen.findByText(/local test/i);
  expect(merchantName).toBeInTheDocument();
});
