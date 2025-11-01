const Sales = require('../models/sales');

// Create new sale
const createSale = async (req, res) => {
  try {
    const {
      weight,
      quantity,
      price,
      date,
      customerName,
      saleType,
      paymentMode,
      cashAmount,
      upiAmount,
    } = req.body;

    const newSale = new Sales({
      weight,
      quantity,
      price,
      date,
      customerName,
      saleType,
      paymentMode,
      cashAmount,
      upiAmount,
    });

    await newSale.save();

    res.status(201).json({
      message: "✅ Sale saved successfully",
      data: newSale,
    });
  } catch (error) {
    console.error("❌ Error in createSale:", error);
    res.status(400).json({ message: error.message });
  }
};

// Get all sales
const getSales = async (req, res) => {
  try {
    const sales = await Sales.find().sort({ date: -1 });
    res.status(200).json(sales);
  } catch (error) {
    console.error("❌ Error fetching sales:", error.message);
    res.status(500).json({ message: '❌ Failed to fetch sales' });
  }
};

module.exports = { createSale, getSales };