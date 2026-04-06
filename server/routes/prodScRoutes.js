const express = require("express");
const router = express.Router();

const {
  addProduct,
  getProducts,
  deleteProduct
} = require("../controllers/ProdController");

router.post("/", addProduct);
router.get("/", getProducts);
router.delete("/:id", deleteProduct);

module.exports = router;