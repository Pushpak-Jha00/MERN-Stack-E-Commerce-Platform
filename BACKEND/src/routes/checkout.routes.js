import express from "express";

import {checkoutSummary}  from "../controllers/checkout.controller.js";

import protect from "../middleware/auth.middleware.js";
import validate from "../middleware/validation.middleware.js";

import { checkoutSummaryValidation } from "../validation/checkout.validation.js";

const router = express.Router();

router.post(
  "/summary",
  protect,
  validate(checkoutSummaryValidation),
  checkoutSummary,
);

export default router;
