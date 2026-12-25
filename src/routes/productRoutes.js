
import express from "express";
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct
} from "../controllers/productController.js";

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

export default router;