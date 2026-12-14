const express = require("express");
const controller = require("../controllers/salesController");

const router = express.Router();
router.post("/", controller.recordSale);
router.get("/", controller.getAllSales);
router.get("/product/:productId", controller.getSalesByProduct);

module.exports = router;
