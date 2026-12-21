import express from "express";

import {
  subscribeNewsletter,
  unsubscribeNewsletter,
} from "../controllers/newsletter.controller.js";

import validate from "../middleware/validation.middleware.js";

import {
  subscribeValidation,
  unsubscribeValidation,
} from "../validation/newsletter.validation.js";

const router = express.Router();

// ======================================
// Subscribe
// ======================================

router.post("/subscribe", validate(subscribeValidation), subscribeNewsletter);

// ======================================
// Unsubscribe
// ======================================

router.post(
  "/unsubscribe",
  validate(unsubscribeValidation),
  unsubscribeNewsletter,
);

export default router;
