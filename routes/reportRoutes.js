const express = require("express");
const controller = require("../controllers/reportController");
const databaseController = require("../controllers/databaseController");

const router = express.Router();
router.post("/init", controller.initializeSampleData);
router.get("/total-quantity-sold", controller.totalQuantitySold);
router.get("/highest-stock", controller.highestStockProduct);
router.get("/suppliers-starting-with-f", controller.suppliersStartingWithF);
router.get("/products-never-sold", controller.productsNeverSold);
router.get("/sales", controller.salesJoinReport);

router.post("/database/category", databaseController.addCategory);
router.delete("/database/category", databaseController.removeCategory);
router.patch("/database/contact-number", databaseController.changeContactNumber);
router.patch("/database/product-name-not-null", databaseController.addProductNameNotNull);

module.exports = router;
