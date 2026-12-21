import express from "express";

import {
  addToCart,
  getMyCart,
  updateCartQuantity,
  removeCartItem,
  clearCart,
} from "../controllers/cart.controller.js";

import protect from "../middleware/auth.middleware.js";

import validate from "../middleware/validation.middleware.js";

import {
  addToCartValidation,
  updateCartValidation,
  removeCartValidation,
} from "../validation/cart.validation.js";

const router = express.Router();

// Add Product
router.post("/", protect, validate(addToCartValidation), addToCart);

// Get Cart
router.get("/", protect, getMyCart);

// Update Quantity
router.put("/", protect, validate(updateCartValidation), updateCartQuantity);

// Remove One Item
router.delete("/item", protect, validate(removeCartValidation), removeCartItem);

// Clear Cart
router.delete("/", protect, clearCart);

export default router;
