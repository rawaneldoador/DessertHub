const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/authMiddleware");

const { checkoutOrder } = require("../models/orderModel");

// CHECKOUT
router.post("/checkout", verifyToken, async (req, res) => {
  try {
    const userId = req.user.userId;

    const orderId = await checkoutOrder(userId);

    res.send(`Order placed successfully. ID: ${orderId}`);
  } catch (err) {
    console.error("Order Error:", err);

    if (err.message === "Cart is empty") {
      return res.status(400).send(err.message);
    }

    res.status(500).send("Error in checkout");
  }
});

module.exports = router;