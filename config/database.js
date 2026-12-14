require("dotenv").config();
const mysql = require("mysql2/promise");

const connectionOptions = {
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  multipleStatements: true,
   allowPublicKeyRetrieval: true
};

let pool;

async function initializeDatabase() {
  // Connect without a database first so the database itself can be created.
  const connection = await mysql.createConnection(connectionOptions);
  await connection.query(
    "CREATE DATABASE IF NOT EXISTS ?? CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci",
    [process.env.DB_NAME || "retail_store"]
  );
  await connection.end();

  pool = mysql.createPool({
    ...connectionOptions,
    database: process.env.DB_NAME || "retail_store",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });

  await pool.query(`
    CREATE TABLE IF NOT EXISTS Suppliers (
      SupplierID INT PRIMARY KEY AUTO_INCREMENT,
      SupplierName VARCHAR(255) NOT NULL,
      ContactNumber VARCHAR(15)
    )
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS Products (
      ProductID INT PRIMARY KEY AUTO_INCREMENT,
      ProductName VARCHAR(255) NOT NULL,
      Price DECIMAL(10,2) NOT NULL,
      StockQuantity INT NOT NULL,
      SupplierID INT NOT NULL,
      CONSTRAINT fk_products_supplier FOREIGN KEY (SupplierID)
        REFERENCES Suppliers(SupplierID)
        ON UPDATE CASCADE ON DELETE RESTRICT
    )
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS Sales (
      SaleID INT PRIMARY KEY AUTO_INCREMENT,
      ProductID INT NOT NULL,
      QuantitySold INT NOT NULL,
      SaleDate DATE NOT NULL,
      CONSTRAINT fk_sales_product FOREIGN KEY (ProductID)
        REFERENCES Products(ProductID)
        ON UPDATE CASCADE ON DELETE RESTRICT
    )
  `);
  return pool;
}

function getPool() {
  if (!pool) throw new Error("Database has not been initialized");
  return pool;
}

module.exports = { initializeDatabase, getPool };
