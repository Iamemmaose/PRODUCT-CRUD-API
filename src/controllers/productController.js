
const { randomUUID } = require("node:crypto");

// In-memory storage
let products = [];

// CREATE PRODUCT
function createProduct(req, res) {
  const { name, price, description, category } = req.body;

  if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Product name is required."
    });
  }

  if (
    typeof price !== "number" ||
    !Number.isFinite(price) ||
    price < 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Price must be a non-negative number."
    });
  }

  if (
    description !== undefined &&
    typeof description !== "string"
  ) {
    return res.status(400).json({
      success: false,
      message: "Description must be a string."
    });
  }

  if (
    category !== undefined &&
    typeof category !== "string"
  ) {
    return res.status(400).json({
      success: false,
      message: "Category must be a string."
    });
  }

  const newProduct = {
    id: randomUUID(),
    name: name.trim(),
    price,
    description: description?.trim() || "",
    category: category?.trim() || "",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  products.push(newProduct);

  return res.status(201).json({
    success: true,
    message: "Product created successfully.",
    data: newProduct
  });
}

// GET ALL PRODUCTS
function getAllProducts(req, res) {
  return res.status(200).json({
    success: true,
    count: products.length,
    data: products
  });
}

// GET PRODUCT BY ID
function getProductById(req, res) {
  const product = products.find(
    (item) => item.id === req.params.id
  );

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found."
    });
  }

  return res.status(200).json({
    success: true,
    data: product
  });
}

// UPDATE PRODUCT
function updateProduct(req, res) {
  const product = products.find(
    (item) => item.id === req.params.id
  );

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found."
    });
  }

  const allowedFields = [
    "name",
    "price",
    "description",
    "category"
  ];

  const updates = Object.keys(req.body);

  if (updates.length === 0) {
    return res.status(400).json({
      success: false,
      message: "Provide at least one field to update."
    });
  }

  const invalidFields = updates.filter(
    (field) => !allowedFields.includes(field)
  );

  if (invalidFields.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid fields provided."
    });
  }

  if (
    "name" in req.body &&
    (typeof req.body.name !== "string" ||
      req.body.name.trim() === "")
  ) {
    return res.status(400).json({
      success: false,
      message: "Name must be a non-empty string."
    });
  }

  if (
    "price" in req.body &&
    (typeof req.body.price !== "number" ||
      !Number.isFinite(req.body.price) ||
      req.body.price < 0)
  ) {
    return res.status(400).json({
      success: false,
      message: "Price must be a non-negative number."
    });
  }

  for (const field of ["description", "category"]) {
    if (
      field in req.body &&
      typeof req.body[field] !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: `${field} must be a string.`
      });
    }
  }

  if ("name" in req.body) {
    product.name = req.body.name.trim();
  }

  if ("price" in req.body) {
    product.price = req.body.price;
  }

  if ("description" in req.body) {
    product.description = req.body.description.trim();
  }

  if ("category" in req.body) {
    product.category = req.body.category.trim();
  }

  product.updatedAt = new Date().toISOString();

  return res.status(200).json({
    success: true,
    message: "Product updated successfully.",
    data: product
  });
}

// DELETE PRODUCT
function deleteProduct(req, res) {
  const productIndex = products.findIndex(
    (item) => item.id === req.params.id
  );

  if (productIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Product not found."
    });
  }

  const deletedProduct = products.splice(
    productIndex,
    1
  )[0];

  return res.status(200).json({
    success: true,
    message: "Product deleted successfully.",
    data: deletedProduct
  });
}

// EXPORT FUNCTIONS
module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct
};