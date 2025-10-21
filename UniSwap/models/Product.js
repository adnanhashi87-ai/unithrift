const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number,
  category: String,
  location: String,
  delivery: String,
  eco: Boolean,
  image: String,
  university: String,
  isFeatured: { type: Boolean, default: false },
  featuredUntil: { type: Date, default: null },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Product", productSchema);