const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/authMiddleware");

// 👇 استدعاء الموديل
const {
  addToCart,
  getCartByUser,
  deleteCartItem
} = require("../models/cartModel");

// ADD
router.post("/add", verifyToken, async (req, res) => {
  try {
    const { productId, sizeId, quantity } = req.body;
    const userId = req.user.userId;

    await addToCart(userId, productId, sizeId, quantity);

    res.send("Added to cart");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error");
  }
});

// GET
router.get("/", verifyToken, async (req, res) => {
  try {
    const userId = req.user.userId;

    const cart = await getCartByUser(userId);

    res.json(cart);
  } catch (err) {
    res.status(500).send("Error");
  }
});

// DELETE
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const cartId = req.params.id;
    const userId = req.user.userId;

    await deleteCartItem(cartId, userId);

    res.send("Item removed");
  } catch (err) {
    res.status(500).send("Error");
  }
});

module.exports = router;