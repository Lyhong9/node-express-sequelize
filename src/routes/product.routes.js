const express = require("express");
const router = express.Router();
const productController = require("../controllers/product.controller");

const { validateProduct } = require("../middlewares/validate.middleware");

router.post("/", validateProduct, productController.createProduct);
router.put("/:id", validateProduct, productController.createProduct);

const { authenticate, authorize } = require("../middlewares/auth.middleware");

router.post(
  "/",
  authenticate,
  authorize("admin"),
  productController.createProduct
);

router.get("/", productController.getAllProducts);
router.get("/:id", productController.getProductById);
router.post("/", productController.createProduct);
router.put("/:id", productController.updateProduct);
router.delete("/:id", productController.deleteProduct);

module.exports = router;