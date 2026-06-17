const getPool = require("../config/db");

// CHECKOUT
const checkoutOrder = async (userId) => {
  const pool = await getPool();

  // 1️⃣ هات الكارت
  const cartItems = await pool.request()
    .input("userId", userId)
    .query(`
      SELECT * FROM Cart WHERE UserID = @userId
    `);

  if (cartItems.recordset.length === 0) {
    throw new Error("Cart is empty");
  }

  // 2️⃣ اعمل Order
  const orderResult = await pool.request()
    .input("userId", userId)
    .query(`
      INSERT INTO Orders (UserID)
      OUTPUT INSERTED.OrderID
      VALUES (@userId)
    `);

  const orderId = orderResult.recordset[0].OrderID;

  // 3️⃣ ضيف OrderItems
  for (let item of cartItems.recordset) {
    await pool.request()
      .input("orderId", orderId)
      .input("productId", item.ProductID)
      .input("sizeId", item.SizeID)
      .input("quantity", item.Quantity)
      .query(`
        INSERT INTO OrderItems (OrderID, ProductID, SizeID, Quantity)
        VALUES (@orderId, @productId, @sizeId, @quantity)
      `);
  }

  // 4️⃣ امسح الكارت
  await pool.request()
    .input("userId", userId)
    .query(`
      DELETE FROM Cart WHERE UserID = @userId
    `);

  return orderId;
};

module.exports = {
  checkoutOrder
};