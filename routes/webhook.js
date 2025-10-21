const express = require("express");
const router = express.Router();
const Stripe = require("stripe");
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

router.post("/stripe", express.raw({ type: "application/json" }), async (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    console.error("Webhook error:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const productId = new URL(session.success_url).searchParams.get("productId");

    // TODO: Replace with DB logic
    console.log(`✅ Payment confirmed for product ${productId}`);
    // Example: await Product.findByIdAndUpdate(productId, {
    //   isFeatured: true,
    //   featuredUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    // });
  }

  res.status(200).end();
});

module.exports = router;