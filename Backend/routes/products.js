const express = require("express");
const router = express.Router();

// 👇 استدعاء الموديل
const { getAllProducts } = require("../models/productModel");

// GET PRODUCTS
router.get("/", async (req, res) => {
  try {
    const products = await getAllProducts();

    res.json(products);
  } catch (err) {
    console.error("Products Error:", err);
    res.status(500).send("Error fetching products");
  }
});

module.exports = router;