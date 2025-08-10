const express = require('express');
const router = express.Router();
const Offer = require('../models/Offer');

router.get('/', async (req, res) => {
  try {
    const offers = await Offer.find().populate('merchant');
    res.json(offers);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/:id', async (req, res) => {
  try {
    const offer = await Offer.findById(req.params.id).populate('merchant');
    if (!offer) return res.status(404).json({ error: 'Not found' });
    res.json(offer);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  try {
    const newOffer = new Offer(req.body);
    const saved = await newOffer.save();
    res.status(201).json(saved);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
  try {
    const updated = await Offer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await Offer.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
