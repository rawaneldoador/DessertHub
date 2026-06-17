const express = require("express");
const cors = require("cors");

const app = express();

// Middleware (لازم الأول)
app.use(cors());
app.use(express.json());

console.log("🔥 Server file is running");

// Routes
const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/products");
const cartRoutes = require("./routes/cart");
const orderRoutes = require("./routes/orders");
const errorHandler = require("./middleware/errorHandler");

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);

app.get("/", (req, res) => {
  res.send("Dessert Shop API is working 🍦");
});


app.use(errorHandler);

 

// Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});