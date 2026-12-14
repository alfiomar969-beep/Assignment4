const { getPool } = require("../config/database");

function positiveInteger(value) {
  const number = Number(value);
  return Number.isInteger(number) && number > 0 ? number : null;
}

async function recordSale(req, res) {
  const productId = positiveInteger(req.body.ProductID);
  const quantity = positiveInteger(req.body.QuantitySold);
  const saleDate = req.body.SaleDate;
  if (!productId || !quantity || !/^\d{4}-\d{2}-\d{2}$/.test(saleDate || "")) {
    return res.status(400).json({ error: "ProductID, positive QuantitySold, and SaleDate (YYYY-MM-DD) are required" });
  }

  const pool = getPool();
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [products] = await connection.query(
      "SELECT StockQuantity FROM Products WHERE ProductID = ?",
      [productId]
    );
    if (!products.length) {
      await connection.rollback();
      return res.status(404).json({ error: "Product not found" });
    }
    if (products[0].StockQuantity < quantity) {
      await connection.rollback();
      return res.status(400).json({ error: "Not enough stock" });
    }
    await connection.query(
      "UPDATE Products SET StockQuantity = StockQuantity - ? WHERE ProductID = ?",
      [quantity, productId]
    );
    const [result] = await connection.query(
      "INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)",
      [productId, quantity, saleDate]
    );
    await connection.commit();
    res.status(201).json({ SaleID: result.insertId, ProductID: productId, QuantitySold: quantity, SaleDate: saleDate });
  } catch (error) {
    await connection.rollback();
    res.status(500).json({ error: "Could not record sale" });
  } finally {
    connection.release();
  }
}

async function getAllSales(req, res) {
  try {
    const [rows] = await getPool().query("SELECT * FROM Sales");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "Could not retrieve sales" });
  }
}

async function getSalesByProduct(req, res) {
  const productId = positiveInteger(req.params.productId);
  if (!productId) return res.status(400).json({ error: "Invalid product ID" });
  try {
    const [rows] = await getPool().query(
      "SELECT * FROM Sales WHERE ProductID = ?",
      [productId]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "Could not retrieve sales" });
  }
}

module.exports = { recordSale, getAllSales, getSalesByProduct };
