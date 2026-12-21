import express from "express";

import protect from "../middleware/auth.middleware.js";
import validate from "../middleware/validation.middleware.js";

import {
  createReview,
  getProductReviews,
  updateReview,
  deleteReview,
} from "../controllers/review.controller.js";

import {
  createReviewValidation,
  updateReviewValidation,
} from "../validation/review.validation.js";

const router = express.Router();

router.get("/product/:productId", getProductReviews);

router.post("/", protect, validate(createReviewValidation), createReview);

router.put("/:id", protect, validate(updateReviewValidation), updateReview);

router.delete("/:id", protect, deleteReview);

export default router;
