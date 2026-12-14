const { getPool } = require("../config/database");

async function addCategory(req, res) {
  try {
    await getPool().query("ALTER TABLE Products ADD COLUMN Category VARCHAR(255) NULL");
    res.json({ message: "Category column added" });
  } catch (error) {
    if (error.code === "ER_DUP_FIELDNAME") return res.status(409).json({ error: "Category column already exists" });
    res.status(500).json({ error: "Could not add Category column" });
  }
}

async function removeCategory(req, res) {
  try {
    await getPool().query("ALTER TABLE Products DROP COLUMN Category");
    res.json({ message: "Category column removed" });
  } catch (error) {
    if (error.code === "ER_CANT_DROP_FIELD_OR_KEY") return res.status(409).json({ error: "Category column does not exist" });
    res.status(500).json({ error: "Could not remove Category column" });
  }
}

async function changeContactNumber(req, res) {
  try {
    await getPool().query("ALTER TABLE Suppliers MODIFY ContactNumber VARCHAR(15)");
    res.json({ message: "ContactNumber changed to VARCHAR(15)" });
  } catch (error) {
    res.status(500).json({ error: "Could not change ContactNumber" });
  }
}

async function addProductNameNotNull(req, res) {
  try {
    await getPool().query("ALTER TABLE Products MODIFY ProductName VARCHAR(255) NOT NULL");
    res.json({ message: "ProductName is now NOT NULL" });
  } catch (error) {
    res.status(500).json({ error: "Could not add NOT NULL constraint" });
  }
}

module.exports = { addCategory, removeCategory, changeContactNumber, addProductNameNotNull };
