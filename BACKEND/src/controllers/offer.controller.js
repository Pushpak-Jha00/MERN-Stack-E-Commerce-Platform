import slugify from "slugify";

import Offer from "../models/Offer.js";

import asyncHandler from "../utils/asyncHadler.js";

// ======================================
// Create Offer
// ======================================

export const createOffer = asyncHandler(async (req, res) => {
  const data = req.body;

  if (new Date(data.endDate) <= new Date(data.startDate)) {
    return res.status(400).json({
      success: false,
      message: "End date must be after start date.",
    });
  }

  const slug = slugify(data.slug || data.title, {
    lower: true,
    strict: true,
  });

  const exists = await Offer.findOne({
    slug,
    isDeleted: false,
  });

  if (exists) {
    return res.status(400).json({
      success: false,
      message: "Offer with this slug already exists.",
    });
  }

  const offer = await Offer.create({
    ...data,
    slug,
    createdBy: req.user._id,
  });

  return res.status(201).json({
    success: true,
    message: "Offer created successfully.",
    offer,
  });
});

// ======================================
// Get All Offers
// ======================================

export const getOffers = asyncHandler(async (req, res) => {
  const offers = await Offer.find({
    isDeleted: false,
  })
    .populate("product", "name")
    .populate("category", "name")
    .populate("brand", "name")
    .sort({
      priority: -1,
      createdAt: -1,
    });

  return res.status(200).json({
    success: true,
    offers,
  });
});

// ======================================
// Get Offer By Id
// ======================================

export const getOfferById = asyncHandler(async (req, res) => {
  const offer = await Offer.findOne({
    _id: req.params.id,
    isDeleted: false,
  })
    .populate("product", "name")
    .populate("category", "name")
    .populate("brand", "name");

  if (!offer) {
    return res.status(404).json({
      success: false,
      message: "Offer not found.",
    });
  }

  return res.status(200).json({
    success: true,
    offer,
  });
});

// ======================================
// Update Offer
// ======================================

export const updateOffer = asyncHandler(async (req, res) => {
  const offer = await Offer.findOne({
    _id: req.params.id,
    isDeleted: false,
  });

  if (!offer) {
    return res.status(404).json({
      success: false,
      message: "Offer not found.",
    });
  }

  const data = req.body;

  if (
    data.startDate &&
    data.endDate &&
    new Date(data.endDate) <= new Date(data.startDate)
  ) {
    return res.status(400).json({
      success: false,
      message: "End date must be after start date.",
    });
  }

  if (data.title || data.slug) {
    const slug = slugify(data.slug || data.title, {
      lower: true,
      strict: true,
    });

    const exists = await Offer.findOne({
      slug,
      isDeleted: false,
      _id: {
        $ne: offer._id,
      },
    });

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Offer slug already exists.",
      });
    }

    data.slug = slug;
  }

  Object.assign(offer, data);

  offer.updatedBy = req.user._id;

  await offer.save();

  return res.status(200).json({
    success: true,
    message: "Offer updated successfully.",
    offer,
  });
});

// ======================================
// Delete Offer
// ======================================

export const deleteOffer = asyncHandler(async (req, res) => {
  const offer = await Offer.findOne({
    _id: req.params.id,
    isDeleted: false,
  });

  if (!offer) {
    return res.status(404).json({
      success: false,
      message: "Offer not found.",
    });
  }

  offer.isDeleted = true;

  offer.updatedBy = req.user._id;

  await offer.save();

  return res.status(200).json({
    success: true,
    message: "Offer deleted successfully.",
  });
});

// ======================================
// Toggle Offer Status
// ======================================

export const toggleOfferStatus = asyncHandler(async (req, res) => {
  const offer = await Offer.findOne({
    _id: req.params.id,
    isDeleted: false,
  });

  if (!offer) {
    return res.status(404).json({
      success: false,
      message: "Offer not found.",
    });
  }

  offer.isActive = req.body.isActive;

  offer.updatedBy = req.user._id;

  await offer.save();

  return res.status(200).json({
    success: true,
    message: `Offer ${
      offer.isActive ? "activated" : "deactivated"
    } successfully.`,
    offer,
  });
});

// ======================================
// Get Active Offers (Public)
// ======================================

export const getActiveOffers = asyncHandler(async (req, res) => {
  const now = new Date();

  console.log("NOW:", now);

  const allOffers = await Offer.find({});
  console.log("ALL OFFERS:", allOffers);

  const offers = await Offer.find({
    isDeleted: false,
    isActive: true,
    startDate: {
      $lte: now,
    },
    endDate: {
      $gte: now,
    },
  });

  console.log("ACTIVE OFFERS:", offers);

  return res.status(200).json({
    success: true,
    offers,
  });
});