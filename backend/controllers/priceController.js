const Price = require('../models/price');

// GET /api/price
const getPrice = async (req, res) => {
  try {
    const priceDoc = await Price.findOne().sort({ updatedAt: -1 });
    if (!priceDoc) return res.status(404).json({ message: 'Price not found' });
    return res.json({ price: priceDoc.value });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch price' });
  }
};

// PUT /api/price
const updatePrice = async (req, res) => {
  try {
    const n = parseFloat(req.body.value);
    if (!Number.isFinite(n)) {
      return res.status(400).json({ message: 'Valid price required' });
    }
    const updatedDoc = await Price.findOneAndUpdate(
      {},
      { value: n, source: 'manual' },
      { new: true, upsert: true }
    );
    return res.json({ price: updatedDoc.value });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update price' });
  }
};

module.exports = { getPrice, updatePrice };