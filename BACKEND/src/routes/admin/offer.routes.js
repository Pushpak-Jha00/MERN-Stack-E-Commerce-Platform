import express from "express";

import {
  createOffer,
  getOffers,
  getOfferById,
  updateOffer,
  deleteOffer,
  toggleOfferStatus,
} from "../../controllers/offer.controller.js";

import protect from "../../middleware/auth.middleware.js";
import isAdmin from "../../middleware/admin.middleware.js";
import validate from "../../middleware/validation.middleware.js";

import {
  createOfferValidation,
  updateOfferValidation,
  updateOfferStatusValidation,
} from "../../validation/offer.validation.js";

const router = express.Router();

// ======================================
// Get All Offers
// ======================================

router.get("/", protect, isAdmin, getOffers);

// ======================================
// Get Offer By Id
// ======================================

router.get("/:id", protect, isAdmin, getOfferById);

// ======================================
// Create Offer
// ======================================

router.post(
  "/",
  protect,
  isAdmin,
  validate(createOfferValidation),
  createOffer,
);

// ======================================
// Update Offer
// ======================================

router.put(
  "/:id",
  protect,
  isAdmin,
  validate(updateOfferValidation),
  updateOffer,
);

// ======================================
// Toggle Status
// ======================================

router.patch(
  "/:id/status",
  protect,
  isAdmin,
  validate(updateOfferStatusValidation),
  toggleOfferStatus,
);

// ======================================
// Delete Offer
// ======================================

router.delete("/:id", protect, isAdmin, deleteOffer);

export default router;
