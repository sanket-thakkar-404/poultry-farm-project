const mongoose = require('mongoose');

const priceSchema = new mongoose.Schema({
  price: {
    type: Number,
    required: true,
    default: 0,
    min: 1,    // price negative nhi ho sakta  
  },

}, { timestamps: true },
)


module.exports = mongoose.model("Price" , priceSchema);