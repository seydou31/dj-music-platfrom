const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const { PORT, MONGODB_URI, CLIENT_URL, STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET } = require("./utils/config");
const routes = require("./routes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Stripe webhook needs raw body — must be before express.json()
const stripe = require("stripe")(STRIPE_SECRET_KEY);
app.post("/api/stripe/webhook", express.raw({ type: "application/json" }), (req, res) => {
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, req.headers["stripe-signature"], STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error("Webhook signature verification failed:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    console.log("Payment successful for track:", session.metadata.trackId);
  }

  res.json({ received: true });
});

// Middleware
app.use(cors({ origin: CLIENT_URL }));
app.use(express.json());

// Serve uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// API routes
app.use("/api", routes);

// Error handler
app.use(errorHandler);

// Connect to MongoDB and start server
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });
