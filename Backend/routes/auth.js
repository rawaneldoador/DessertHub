const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// 👇 الموديل
const { getUserByEmail, createUser } = require("../models/authModel");

// 🔹 REGISTER
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    // check if exists
    const existingUser = await getUserByEmail(email);

    if (existingUser) {
      return res.status(400).send("User already exists");
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create user (مع إضافة phone)
    await createUser(name, email, hashedPassword, phone);

    res.send("User registered successfully");

  } catch (err) {
    console.error("Register Error:", err);
    res.status(500).json({ error: err.message });
  }
});


// 🔹 LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await getUserByEmail(email);

    if (!user) {
      return res.status(400).send("Invalid email or password");
    }

    // compare password
    const isMatch = await bcrypt.compare(password, user.Password);

    if (!isMatch) {
      return res.status(400).send("Invalid email or password");
    }

    // generate token
    const token = jwt.sign(
      {
        userId: user.UserID,
        email: user.Email
      },
      "SECRET_KEY",
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login successful",
      token
    });

  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).send("Error in login");
  }
});

module.exports = router;