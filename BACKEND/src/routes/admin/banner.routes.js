import express from "express";

import upload from "../../middleware/upload.middleware.js";

import protect from "../../middleware/auth.middleware.js";
import isAdmin from "../../middleware/admin.middleware.js";
import validate from "../../middleware/validation.middleware.js";

import {
  createBanner,
  getBanners,
  getBannerById,
  updateBanner,
  deleteBanner,
  toggleBannerStatus,
} from "../../controllers/banner.controller.js";

import {
  createBannerValidation,
  updateBannerValidation,
} from "../../validation/banner.validation.js";

const router = express.Router();

// ======================================
// Get All Banners
// ======================================

router.get("/", protect, isAdmin, getBanners);

// ======================================
// Get Banner By Id
// ======================================

router.get("/:id", protect, isAdmin, getBannerById);

// ======================================
// Create Banner
// ======================================

router.post(
  "/",
  protect,
  isAdmin,
  upload.fields([
    {
      name: "image",
      maxCount: 1,
    },
    {
      name: "mobileImage",
      maxCount: 1,
    },
  ]),
  validate(createBannerValidation),
  createBanner,
);

// ======================================
// Update Banner
// ======================================

router.put(
  "/:id",
  protect,
  isAdmin,
  upload.fields([
    {
      name: "image",
      maxCount: 1,
    },
    {
      name: "mobileImage",
      maxCount: 1,
    },
  ]),
  validate(updateBannerValidation),
  updateBanner,
);

// ======================================
// Delete Banner
// ======================================

router.delete("/:id", protect, isAdmin, deleteBanner);

// ======================================
// Toggle Banner Status
// ======================================

router.patch("/:id/status", protect, isAdmin, toggleBannerStatus);

export default router;
