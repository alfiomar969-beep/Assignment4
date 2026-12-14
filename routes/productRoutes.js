const express = require("express");
const controller = require("../controllers/productController");

const router = express.Router();
router.post("/", controller.createProduct);
router.get("/", controller.getProducts);
router.get("/:id", controller.getProductById);
router.put("/:id", controller.updateProduct);
router.delete("/:id", controller.deleteProduct);
router.patch("/bread/price", controller.updateBreadPrice);
router.delete("/special/eggs", controller.deleteEggs);

module.exports = router;
