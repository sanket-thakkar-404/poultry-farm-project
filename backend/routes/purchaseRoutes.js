const express = require('express');
const router = express.Router();
const { createPurchase, getPurchases } = require('../controllers/purchaseController');

console.log("🔗 [Routes] purchaseRoutes loaded");

router.post('/save-Purchase', (req, res, next) => {
  console.log("➡️ [Route] POST /save-Purchase hit");
  next();
}, createPurchase);

// ✅ Get all purchases
router.get('/purchases', getPurchases);

module.exports = router;