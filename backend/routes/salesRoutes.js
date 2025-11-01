const express = require('express');
const router = express.Router();
const { createSale, getSales } = require('../controllers/salesController');

// isma sare entry hogi sales ki 
router.post('/save-bill', (req, res, next) => {
  console.log("➡️ [Route] POST /save-bill hit");
  next();
}, createSale);


router.get("/sales" , getSales)


module.exports = router;