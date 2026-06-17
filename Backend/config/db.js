const sql = require("mssql");

const config = {
  user: "admin",
  password: "123456",
  server: "localhost",
  database: "DessertHub",
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
};

let pool;

async function getPool() {
  if (pool) return pool;

  pool = await sql.connect(config);
  console.log("🟢 Connected to SQL Server");
  return pool;
}

module.exports = getPool;