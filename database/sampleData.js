require("dotenv").config();
const { initializeDatabase, getPool } = require("../config/database");

async function initializeSampleData() {
  await initializeDatabase();
  const pool = getPool();
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    await connection.query(
      `INSERT INTO Suppliers (SupplierName, ContactNumber)
       SELECT ?, ?
       WHERE NOT EXISTS (SELECT 1 FROM Suppliers WHERE SupplierName = ?)`,
      ["FreshFoods", "01001234567", "FreshFoods"]
    );

    const [supplierRows] = await connection.query(
      "SELECT SupplierID FROM Suppliers WHERE SupplierName = ?",
      ["FreshFoods"]
    );
    const supplierId = supplierRows[0].SupplierID;

    const products = [
      ["Milk", 15.0, 50],
      ["Bread", 10.0, 30],
      ["Eggs", 20.0, 40]
    ];

    for (const [name, price, stock] of products) {
      await connection.query(
        `INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID)
         SELECT ?, ?, ?, ?
         WHERE NOT EXISTS (SELECT 1 FROM Products WHERE ProductName = ?)`,
        [name, price, stock, supplierId, name]
      );
    }

    const [milkRows] = await connection.query(
      "SELECT ProductID FROM Products WHERE ProductName = ?",
      ["Milk"]
    );
    if (milkRows.length > 0) {
      await connection.query(
        `INSERT INTO Sales (ProductID, QuantitySold, SaleDate)
         SELECT ?, 2, ?
         WHERE NOT EXISTS (
           SELECT 1 FROM Sales
           WHERE ProductID = ? AND QuantitySold = 2 AND SaleDate = ?
         )`,
        [milkRows[0].ProductID, "2025-05-20", milkRows[0].ProductID, "2025-05-20"]
      );
    }

    await connection.commit();
    console.log("Database and sample data initialized successfully.");
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

if (require.main === module) {
  initializeSampleData()
    .then(() => process.exit(0))
    .catch((error) => {
      console.error(error.message);
      process.exit(1);
    });
}

module.exports = { initializeSampleData };
