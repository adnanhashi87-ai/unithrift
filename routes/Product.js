// UNISWAP/routes/products.js
const Product = require("../models/Product");
const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  getProductById,
  createProduct
} = require('../controllers/productControllers');
const upload = require('../middleware/upload');

// GET /products - fetch all products
router.get('/', getAllProducts);

// GET /products/:id - fetch product by ID
router.get('/:id', getProductById);

// POST /products - create a new product with optional image upload
router.post('/', upload.single('image'), createProduct);

module.exports = router;