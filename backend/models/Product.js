const mongoose = require('mongoose');
const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  stock: { type: Number, default: 0 },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
  brand: String,
  images: [String],
  attributes: mongoose.Schema.Types.Mixed
}, { timestamps: true });
module.exports = mongoose.model('Product', ProductSchema);
