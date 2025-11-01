const mongoose = require('mongoose');

const purchaseSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
  },
  weight: {
    type: Number,
    required: true,
  },
  quantity: {
    type: Number,
    required: true
  },
  price: {
    type: Number,
    required: true,
  },
  supplierName: {
    type: String,
    required: true,
  },
  PurchaseType: {
    type: String,
  },
  paymentMode: {
    type: String,
  },
  cashAmount: {
    type: Number,
  },
  upiAmount: {
    type: Number,
  },
});
console.log("schama ccreated successfully")
module.exports = mongoose.model("Purchase", purchaseSchema);