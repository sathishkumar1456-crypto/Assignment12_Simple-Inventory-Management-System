const express = require("express");
const router = express.Router();

const productController = require("../contollers/products.controller");

router.get("/", productController.getallProducts);

router.post("/create", productController.createProduct);

router.put("/:id", productController.updateProduct);

router.delete("/:id", productController.deleteProduct);

module.exports = router;