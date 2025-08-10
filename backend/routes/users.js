const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcrypt');

// Obtener todos los usuarios sin el campo password
router.get('/', async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Crear usuario (con password hasheada)
router.post('/', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!password) return res.status(400).json({ error: 'Password required' });

    // Verificar si el email ya existe
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ error: 'Email ya registrado' });

    // Hashear contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      favorites: []
    });

    const saved = await newUser.save();

    // No devolver password al cliente
    const userToReturn = {
      _id: saved._id,
      name: saved.name,
      email: saved.email,
      favorites: saved.favorites,
      createdAt: saved.createdAt
    };

    res.status(201).json(userToReturn);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;

