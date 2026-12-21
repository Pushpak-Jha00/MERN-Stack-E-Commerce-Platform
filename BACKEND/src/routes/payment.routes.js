import express from "express";

import protect from "../middleware/auth.middleware.js";

import {
  createCheckoutSession,
  verifyPayment,
  stripeWebhook,
} from "../controllers/payment.controller.js";

const router = express.Router();

router.post("/create-checkout-session", protect, createCheckoutSession);

router.post("/verify", protect, verifyPayment);

router.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  stripeWebhook,
);

export default router;
