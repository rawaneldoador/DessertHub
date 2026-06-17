const getPool = require("../config/db");

// ADD TO CART
const addToCart = async (userId, productId, sizeId, quantity) => {
  const pool = await getPool();

  await pool.request()
    .input("userId", userId)
    .input("productId", productId)
    .input("sizeId", sizeId)
    .input("quantity", quantity)
    .query(`
      INSERT INTO Cart (UserID, ProductID, SizeID, Quantity)
      VALUES (@userId, @productId, @sizeId, @quantity)
    `);
};

// GET CART
const getCartByUser = async (userId) => {
  const pool = await getPool();

  const result = await pool.request()
    .input("userId", userId)
    .query(`
      SELECT 
        c.CartID,
        p.Name AS ProductName,
        s.Name AS Size,
        c.Quantity,
        pp.Price
      FROM Cart c
      JOIN Products p ON c.ProductID = p.ProductID
      JOIN Sizes s ON c.SizeID = s.SizeID
      JOIN ProductPrices pp 
        ON c.ProductID = pp.ProductID AND c.SizeID = pp.SizeID
      WHERE c.UserID = @userId
    `);

  return result.recordset;
};

// DELETE ITEM
const deleteCartItem = async (cartId, userId) => {
  const pool = await getPool();

  await pool.request()
    .input("cartId", cartId)
    .input("userId", userId)
    .query(`
      DELETE FROM Cart 
      WHERE CartID = @cartId AND UserID = @userId
    `);
};

module.exports = {
  addToCart,
  getCartByUser,
  deleteCartItem
};