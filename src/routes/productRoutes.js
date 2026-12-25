
const express = require("express");

const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");

const router = express.Router();

// CREATE
router.post("/", createProduct);

// GET ALL
router.get("/", getAllProducts);

// GET ONE BY ID
router.get("/:id", getProductById);

// UPDATE
router.patch("/:id", updateProduct);

// DELETE
router.delete("/:id", deleteProduct);

module.exports = router;