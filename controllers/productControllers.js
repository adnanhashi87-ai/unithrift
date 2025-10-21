// controllers/productControllers.js

const db = require('../db/connection');

// GET /products - fetch all products or filter by category
const getAllProducts = (req, res) => {
  const { category } = req.query;

  let query = 'SELECT * FROM products';
  let params = [];

  if (category) {
    query += ' WHERE category = ?';
    params.push(category);
  }

  db.query(query, params, (err, results) => {
    if (err) {
      console.error('Error fetching products:', err.message);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(results);
  });
};

// GET /products/:id - fetch product by ID
const getProductById = (req, res) => {
  const productId = req.params.id;

  db.query('SELECT * FROM products WHERE id = ?', [productId], (err, results) => {
    if (err) {
      console.error('Error fetching product:', err.message);
      return res.status(500).json({ error: 'Database error' });
    }

    if (results.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(results[0]);
  });
};

// POST /products - create a new product with optional image upload
const createProduct = (req, res) => {
  const { name, description, price, category } = req.body;
  const image_url = req.file ? `/uploads/${req.file.filename}` : null;

  if (!name || !price || !category) {
    return res.status(400).json({ error: 'Name, price, and category are required' });
  }

  const query = `
    INSERT INTO products (name, description, price, image_url, category)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(query, [name, description, price, image_url, category], (err, result) => {
    if (err) {
      console.error('Error inserting product:', err.message);
      return res.status(500).json({ error: 'Database error' });
    }

    res.status(201).json({ message: 'Product created', productId: result.insertId });
  });
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct
};