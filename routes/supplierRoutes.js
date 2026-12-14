const express = require("express");
const controller = require("../controllers/supplierController");

const router = express.Router();
router.post("/", controller.createSupplier);
router.get("/", controller.getSuppliers);
router.get("/:id", controller.getSupplierById);
router.put("/:id", controller.updateSupplier);
router.delete("/:id", controller.deleteSupplier);

module.exports = router;
