const Product = require("../models/ProdScis");
const cloudinary = require("../config/cloudinary");

// ADD PRODUCT (BASE64)
exports.addProduct = async (req, res) => {
  try {
    const { name, price, imageBase64 } = req.body;

    if (!name || !price || !imageBase64) {
      return res.status(400).json({ error: "All fields required" });
    }

    // upload image to cloudinary
    const result = await cloudinary.uploader.upload(imageBase64, {
      folder: "products"
    });

    const product = new Product({
      name,
      price,
      image: result.secure_url,
      cloudinary_id: result.public_id
    });

    await product.save();

    res.status(201).json(product);

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
};

// GET ALL PRODUCTS
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// DELETE PRODUCT
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    // delete image from cloudinary
    await cloudinary.uploader.destroy(product.cloudinary_id);

    // delete from DB
    await product.deleteOne();

    res.json({ message: "Product deleted" });

  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};