const { getPool } = require("../config/database");

function positiveInteger(value) {
  const number = Number(value);
  return Number.isInteger(number) && number > 0 ? number : null;
}

async function createSupplier(req, res) {
  const { SupplierName, ContactNumber } = req.body;
  if (!SupplierName || typeof SupplierName !== "string") {
    return res.status(400).json({ error: "SupplierName is required" });
  }
  try {
    const [result] = await getPool().query(
      "INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)",
      [SupplierName.trim(), ContactNumber || null]
    );
    res.status(201).json({ SupplierID: result.insertId, SupplierName, ContactNumber });
  } catch (error) {
    res.status(500).json({ error: "Could not create supplier" });
  }
}

async function getSuppliers(req, res) {
  try {
    const [rows] = await getPool().query("SELECT * FROM Suppliers");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "Could not retrieve suppliers" });
  }
}

async function getSupplierById(req, res) {
  const id = positiveInteger(req.params.id);
  if (!id) return res.status(400).json({ error: "Invalid supplier ID" });
  try {
    const [rows] = await getPool().query("SELECT * FROM Suppliers WHERE SupplierID = ?", [id]);
    if (!rows.length) return res.status(404).json({ error: "Supplier not found" });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Could not retrieve supplier" });
  }
}

async function updateSupplier(req, res) {
  const id = positiveInteger(req.params.id);
  if (!id) return res.status(400).json({ error: "Invalid supplier ID" });
  const { SupplierName, ContactNumber } = req.body;
  if (!SupplierName || typeof SupplierName !== "string") {
    return res.status(400).json({ error: "SupplierName is required" });
  }
  try {
    const [result] = await getPool().query(
      "UPDATE Suppliers SET SupplierName = ?, ContactNumber = ? WHERE SupplierID = ?",
      [SupplierName.trim(), ContactNumber || null, id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: "Supplier not found" });
    res.json({ message: "Supplier updated", SupplierID: id });
  } catch (error) {
    res.status(500).json({ error: "Could not update supplier" });
  }
}

async function deleteSupplier(req, res) {
  const id = positiveInteger(req.params.id);
  if (!id) return res.status(400).json({ error: "Invalid supplier ID" });
  try {
    const [result] = await getPool().query("DELETE FROM Suppliers WHERE SupplierID = ?", [id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: "Supplier not found" });
    res.json({ message: "Supplier deleted" });
  } catch (error) {
    if (error.code === "ER_ROW_IS_REFERENCED_2") {
      return res.status(409).json({ error: "Supplier cannot be deleted because products depend on it" });
    }
    res.status(500).json({ error: "Could not delete supplier" });
  }
}

module.exports = { createSupplier, getSuppliers, getSupplierById, updateSupplier, deleteSupplier };
