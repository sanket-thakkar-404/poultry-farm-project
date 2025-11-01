const Purchase = require('../models/purchase');



const createPurchase = async (req, res) => {
  try {
    // console.log("📩 [Controller] createPurchase called");
    // console.log("📦 Request Body:", req.body);

    // ya kya kara ki sare data body ha woh ya mila ga 
    const {weight, quantity, price, date, supplierName, PurchaseType, paymentMode, cashAmount, upiAmount} = req.body;
    // MongoDB me save karo
    const newPurchase = new Purchase ({
    weight,
    quantity,
    price,
    date,
    supplierName,
    PurchaseType,
    paymentMode,
    cashAmount,
    upiAmount,
    });
    await newPurchase.save();
    console.log("✅ Purchase saved:", newPurchase);
    res.status(201).json({
      message: "✅ Purchase saved successfully",
      data: newPurchase
    });
  } catch (err) {
    console.error("❌ Error in createPurchase:", err);
    res.status(400).json({ message: err.message });
  }
}
const getPurchases = async (req, res) => {
  try {
    const purchases = await Purchase.find().sort({ date: -1 });
    res.status(200).json(purchases);
  } catch (err) {
    console.error("❌ Error fetching purchases:", err.message);
    res.status(500).json({ message: '❌ Failed to fetch purchases' });
  }
};

module.exports = { createPurchase, getPurchases };