const { getPool } = require("../config/database");

function positiveInteger(value) {
  const number = Number(value);
  return Number.isInteger(number) && number > 0 ? number : null;
}

async function createProduct(req, res) {
  const { ProductName, Price, StockQuantity, SupplierID } = req.body;
  if (!ProductName || !Number.isFinite(Number(Price)) || Number(StockQuantity) < 0 || !positiveInteger(SupplierID)) {
    return res.status(400).json({ error: "ProductName, valid Price, non-negative StockQuantity, and SupplierID are required" });
  }

  try {
    const pool = getPool();
    const [result] = await pool.query(
      "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)",
      [ProductName.trim(), Price, StockQuantity, SupplierID]
    );
    res.status(201).json({ ProductID: result.insertId, ProductName, Price, StockQuantity, SupplierID });
  } catch (error) {
    if (error.code === "ER_NO_REFERENCED_ROW_2") return res.status(400).json({ error: "Supplier does not exist" });
    res.status(500).json({ error: "Could not create product" });
  }
}

async function getProducts(req, res) {
  try {
    const [rows] = await getPool().query("SELECT * FROM Products");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "Could not retrieve products" });
  }
}

async function getProductById(req, res) {
  const id = positiveInteger(req.params.id);
  if (!id) return res.status(400).json({ error: "Invalid product ID" });
  try {
    const [rows] = await getPool().query("SELECT * FROM Products WHERE ProductID = ?", [id]);
    if (!rows.length) return res.status(404).json({ error: "Product not found" });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Could not retrieve product" });
  }
}

async function updateProduct(req, res) {
  const id = positiveInteger(req.params.id);
  if (!id) return res.status(400).json({ error: "Invalid product ID" });
  const { ProductName, Price, StockQuantity, SupplierID } = req.body;
  if (!ProductName || !Number.isFinite(Number(Price)) || Number(StockQuantity) < 0 || !positiveInteger(SupplierID)) {
    return res.status(400).json({ error: "ProductName, valid Price, non-negative StockQuantity, and SupplierID are required" });
  }

  try {
    const [result] = await getPool().query(
      "UPDATE Products SET ProductName = ?, Price = ?, StockQuantity = ?, SupplierID = ? WHERE ProductID = ?",
      [ProductName.trim(), Price, StockQuantity, SupplierID, id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: "Product not found" });
    res.json({ message: "Product updated", ProductID: id });
  } catch (error) {
    if (error.code === "ER_NO_REFERENCED_ROW_2") return res.status(400).json({ error: "Supplier does not exist" });
    res.status(500).json({ error: "Could not update product" });
  }
}

async function deleteProduct(req, res) {
  const id = positiveInteger(req.params.id);
  if (!id) return res.status(400).json({ error: "Invalid product ID" });

  try {
    const connection = await getPool().getConnection();
    try {
      await connection.beginTransaction();
      await connection.query("DELETE FROM Sales WHERE ProductID = ?", [id]);
      const [result] = await connection.query("DELETE FROM Products WHERE ProductID = ?", [id]);
      await connection.commit();
      if (result.affectedRows === 0) return res.status(404).json({ error: "Product not found" });
      res.json({ message: "Product deleted" });
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  } catch (error) {
    res.status(500).json({ error: "Could not delete product" });
  }
}

async function updateBreadPrice(req, res) {
  try {
    const [result] = await getPool().query(
      "UPDATE Products SET Price = 25.00 WHERE ProductName = 'Bread'"
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: "Bread not found" });
    res.json({ message: "Bread price updated", Price: 25.0 });
  } catch (error) {
    res.status(500).json({ error: "Could not update Bread price" });
  }
}

async function deleteEggs(req, res) {
  const connection = await getPool().getConnection();
  try {
    await connection.beginTransaction();
    const [products] = await connection.query(
      "SELECT ProductID FROM Products WHERE ProductName = 'Eggs'"
    );
    if (!products.length) {
      await connection.rollback();
      return res.status(404).json({ error: "Eggs not found" });
    }
    await connection.query("DELETE FROM Sales WHERE ProductID = ?", [products[0].ProductID]);
    await connection.query("DELETE FROM Products WHERE ProductID = ?", [products[0].ProductID]);
    await connection.commit();
    res.json({ message: "Eggs deleted" });
  } catch (error) {
    await connection.rollback();
    res.status(500).json({ error: "Could not delete Eggs" });
  } finally {
    connection.release();
  }
}

module.exports = {
  createProduct, getProducts, getProductById, updateProduct, deleteProduct,
  updateBreadPrice, deleteEggs
};
