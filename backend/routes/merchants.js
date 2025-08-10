const express = require('express');
const router = express.Router();
const Merchant = require('../models/Merchant');

router.get('/', async (req, res) => {
  try {
    const merchants = await Merchant.find();
    res.json(merchants);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  try {
    const newMerchant = new Merchant(req.body);
    const saved = await newMerchant.save();
    res.status(201).json(saved);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

module.exports = router;
