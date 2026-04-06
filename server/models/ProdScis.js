const mongoose = require("mongoose");

const ProdSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true },
  cloudinary_id: { type: String }
});

module.exports = mongoose.model("Product", ProdSchema);