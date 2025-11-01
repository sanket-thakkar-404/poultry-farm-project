const mongoose = require('mongoose');

const salesSchema = new mongoose.Schema({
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
  customerName: {
    type: String,
    required: true,
  },
  saleType: {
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
console.log("schema created successfully")
module.exports = mongoose.model("sales", salesSchema);