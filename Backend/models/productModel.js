const getPool = require("../config/db");

// GET ALL PRODUCTS
const getAllProducts = async () => {
  const pool = await getPool();

  const result = await pool.request().query(`
    SELECT 
      p.ProductID,
      p.Name AS ProductName,
      c.Name AS Category,
      s.Name AS Size,
      pp.Price
    FROM Products p
    JOIN Categories c ON p.CategoryID = c.CategoryID
    JOIN ProductPrices pp ON p.ProductID = pp.ProductID
    JOIN Sizes s ON pp.SizeID = s.SizeID
  `);

  return result.recordset;
};

module.exports = {
  getAllProducts
};