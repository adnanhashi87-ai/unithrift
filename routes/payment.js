require("dotenv").config(); // ✅ Load environment variables first

const express = require("express");
const router = express.Router();
const Stripe = require("stripe");

// ✅ Defensive check for Stripe key
if (!process.env.STRIPE_SECRET_KEY) {
  console.error("❌ STRIPE_SECRET_KEY is missing from .env");
  process.exit(1);
}

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

router.post("/create-checkout-session", async (req, res) => {
  const { productId, title, price } = req.body;

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "gbp",
            product_data: { name: `Feature: ${title}` },
            unit_amount: Math.round(price * 100), // Stripe uses pence
          },
          quantity: 1,
        },
      ],
      success_url: `http://localhost:5500/confirmation.html?productId=${productId}`,
      cancel_url: `http://localhost:5500/payment.html?cancelled=true`,
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error("❌ Stripe error:", err.message);
    res.status(500).json({ error: "Payment session creation failed" });
  }
});

module.exports = router;