const getPool = require("../config/db");

// 🔹 GET USER BY EMAIL
const getUserByEmail = async (email) => {
  const pool = await getPool();

  const result = await pool.request()
    .input("email", email)
    .query("SELECT * FROM Users WHERE Email = @email");

  return result.recordset[0]; // يرجع user واحد
};

// 🔹 CREATE USER
const createUser = async (name, email, password, phone) => {
  const pool = await getPool();

  await pool.request()
    .input("name", name)
    .input("email", email)
    .input("password", password)
    .input("phone", phone) 
    .query(`
      INSERT INTO Users (Username, Email, Password, Phone)
      VALUES (@name, @email, @password, @phone)
    `);
};

module.exports = {
  getUserByEmail,
  createUser
};