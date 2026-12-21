import express from "express";

import {
  createProduct,
  getProducts,
  getProduct,
  getProductById,
  updateProduct,
  deleteProduct,
  restoreProduct,
  getAllProductsAdmin,
  getAdminProductById,
  getFeaturedProducts,
  getBestSellerProducts,
  getTopRatedProducts,
} from "../controllers/product.controller.js";

import protect from "../middleware/auth.middleware.js";
import superAdmin from "../middleware/admin.middleware.js";
import upload from "../middleware/upload.middleware.js";
import parseJson from "../middleware/parseJson.middleware.js";
import validate from "../middleware/validation.middleware.js";

import { createProductValidation } from "../validation/product.validation.js";

const router = express.Router();

// ======================================
// Public Routes
// ======================================

router.get("/", getProducts);

router.get("/featured", getFeaturedProducts);

router.get("/best-sellers", getBestSellerProducts);

router.get("/top-rated", getTopRatedProducts);

router.get("/id/:id", getProductById);

router.get("/:slug", getProduct);

// ======================================
// Admin Routes
// ======================================

router.get("/admin/all", protect, superAdmin, getAllProductsAdmin);

router.get("/admin/:id", protect, superAdmin, getAdminProductById);

// ======================================
// Create Product
// ======================================

router.post(
  "/",
  protect,
  superAdmin,
  upload.array("images", 8),
  parseJson,
  validate(createProductValidation),
  createProduct,
);

// ======================================
// Update Product
// ======================================

router.put(
  "/:id",
  protect,
  superAdmin,
  upload.array("images", 8),
  parseJson,
  updateProduct,
);

// ======================================
// Delete & Restore Product
// ======================================

router.delete("/:id", protect, superAdmin, deleteProduct);

router.patch("/:id/restore", protect, superAdmin, restoreProduct);

export default router;
