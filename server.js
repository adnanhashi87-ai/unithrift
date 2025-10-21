// ==========================================
// UniSwap Server Setup with MongoDB + Stripe
// ==========================================

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');
const Product = require("./UniSwap/models/Product");
require("dotenv").config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// Create Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use("/api/payment", require("./routes/payment"));

// Ensure uploads folder exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, 'image-' + uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// Product upload route
app.post('/products', upload.single('image'), async (req, res) => {
  try {
    const featuredUntil =
      req.body.featuredUntil && req.body.featuredUntil !== "null"
        ? new Date(req.body.featuredUntil)
        : null;

    const product = new Product({
      title: req.body.title,
      image: req.file.filename,
      price: req.body.price,
      description: req.body.description,
      category: req.body.category,
      location: req.body.location,
      delivery: req.body.delivery,
      eco: req.body.eco === 'true',
      isFeatured: req.body.isFeatured === 'true',
      featuredUntil
    });

    await product.save();
    console.log('🆕 Product saved:', product.title);
    res.status(201).json({ message: 'Product created successfully', product });
  } catch (err) {
    console.error('❌ Upload error:', err);
    res.status(500).json({ error: 'Server error during upload' });
  }
});

app.get('/products/featured', async (req, res) => {
  try {
    const featuredProducts = await Product.find({
      isFeatured: true,
      featuredUntil: { $gt: new Date() } // Only show listings still active
    }).sort({ featuredUntil: -1 }); // Optional: show newest featured first

    res.json(featuredProducts);
  } catch (err) {
    console.error('❌ Featured fetch error:', err);
    res.status(500).json({ error: 'Failed to fetch featured products' });
  }
});


// Product fetch route
app.get('/products', async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json(products);
});

// Stripe webhook route
const Stripe = require("stripe");
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

app.post("/webhook/stripe", express.raw({ type: "application/json" }), async (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    console.error("❌ Webhook error:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const productId = new URL(session.success_url).searchParams.get("productId");

    const updated = await Product.findByIdAndUpdate(productId, {
      isFeatured: true,
      featuredUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    });

    if (updated) {
      console.log(`✅ Featured listing activated for product ${productId}`);
    } else {
      console.warn(`⚠️ Product not found for ID ${productId}`);
    }
  }

  res.status(200).end();
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://127.0.0.1:${PORT}`);
});