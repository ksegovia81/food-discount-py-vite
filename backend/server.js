require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const offersRoute = require('./routes/offers');
const merchantsRoute = require('./routes/merchants');
const usersRoute = require('./routes/users');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
connectDB(process.env.MONGO_URI);

app.use('/api/offers', offersRoute);
app.use('/api/merchants', merchantsRoute);
app.use('/api/users', usersRoute);

const server = app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Error: El puerto ${PORT} ya está en uso. Liberá el puerto o cambialo en .env`);
  } else {
    console.error('Error del servidor:', err);
  }
});
