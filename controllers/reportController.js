const { getPool } = require("../config/database");

async function totalQuantitySold(req, res) {
  try {
    const [rows] = await getPool().query(`
      SELECT p.ProductID, p.ProductName, SUM(s.QuantitySold) AS TotalQuantitySold
      FROM Products p
      LEFT JOIN Sales s ON s.ProductID = p.ProductID
      GROUP BY p.ProductID, p.ProductName
      ORDER BY p.ProductID
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "Could not retrieve total quantity sold" });
  }
}

async function highestStockProduct(req, res) {
  try {
    const [rows] = await getPool().query(`
      SELECT * FROM Products
      ORDER BY StockQuantity DESC
      LIMIT 1
    `);
    if (!rows.length) return res.status(404).json({ error: "No products found" });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Could not retrieve highest-stock product" });
  }
}

async function suppliersStartingWithF(req, res) {
  try {
    const [rows] = await getPool().query(
      "SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%'"
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "Could not retrieve suppliers" });
  }
}

async function productsNeverSold(req, res) {
  try {
    const [rows] = await getPool().query(`
      SELECT p.*
      FROM Products p
      LEFT JOIN Sales s ON s.ProductID = p.ProductID
      WHERE s.SaleID IS NULL
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "Could not retrieve unsold products" });
  }
}

async function salesJoinReport(req, res) {
  try {
    const [rows] = await getPool().query(`
      SELECT s.SaleID, p.ProductName, s.QuantitySold, s.SaleDate
      FROM Sales s
      INNER JOIN Products p ON p.ProductID = s.ProductID
      ORDER BY s.SaleID
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "Could not retrieve sales report" });
  }
}

async function initializeSampleData(req, res) {
  try {
    const { initializeSampleData } = require("../database/sampleData");
    await initializeSampleData();
    res.json({ message: "Sample data initialized without duplicate records" });
  } catch (error) {
    res.status(500).json({ error: "Could not initialize sample data" });
  }
}

module.exports = {
  totalQuantitySold, highestStockProduct, suppliersStartingWithF,
  productsNeverSold, salesJoinReport, initializeSampleData
};
