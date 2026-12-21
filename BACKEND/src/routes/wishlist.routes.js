import express from "express";

import {
  addToWishlist,
  getWishlist,
  removeFromWishlist,
  clearWishlist,
} from "../controllers/wishlist.controller.js";

import protect from "../middleware/auth.middleware.js";
import validate from "../middleware/validation.middleware.js";

import { addWishlistValidation } from "../validation/wishlist.validation.js";

const router = express.Router();

router.post("/", protect, validate(addWishlistValidation), addToWishlist);

router.get("/", protect, getWishlist);

router.delete("/:product", protect, removeFromWishlist);

router.delete("/", protect, clearWishlist);

export default router;
