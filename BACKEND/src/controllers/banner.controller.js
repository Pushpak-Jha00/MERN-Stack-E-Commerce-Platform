import Banner from "../models/Banner.js";

import asyncHandler from "../utils/asyncHadler.js";
import { uploadImage, deleteImage } from "../utils/cloudinary.js";

// ======================================
// Create Banner
// ======================================

export const createBanner = asyncHandler(async (req, res) => {
  const data = req.body;

  // ======================================
  // Desktop Image Required
  // ======================================

  if (!req.files?.image?.[0]) {
    return res.status(400).json({
      success: false,
      message: "Banner image is required.",
    });
  }

  const banner = new Banner({
    title: data.title,
    subtitle: data.subtitle,
    description: data.description,
    buttonText: data.buttonText,
    redirectUrl: data.redirectUrl,
    displayOrder: data.displayOrder,
    startDate: data.startDate,
    endDate: data.endDate || null,
    isActive: data.isActive,
    createdBy: req.user._id,
  });

  // Desktop Image
  if (req.files?.image?.[0]) {
    const result = await uploadImage(
      req.files.image[0],
      "fashion-store/banners",
    );

    banner.image = {
      url: result.secure_url,
      public_id: result.public_id,
    };
  }

  // Mobile Image
  if (req.files?.mobileImage?.[0]) {
    const result = await uploadImage(
      req.files.mobileImage[0],
      "fashion-store/banners",
    );

    banner.mobileImage = {
      url: result.secure_url,
      public_id: result.public_id,
    };
  }

  await banner.save();

  return res.status(201).json({
    success: true,
    message: "Banner created successfully.",
    banner,
  });
});

// ======================================
// Get All Banners
// ======================================

export const getBanners = asyncHandler(async (req, res) => {
  const banners = await Banner.find({
    isDeleted: false,
  }).sort({
    displayOrder: 1,
    createdAt: -1,
  });

  return res.status(200).json({
    success: true,
    banners,
  });
});

// ======================================
// Get Banner By Id
// ======================================

export const getBannerById = asyncHandler(async (req, res) => {
  const banner = await Banner.findOne({
    _id: req.params.id,
    isDeleted: false,
  });

  if (!banner) {
    return res.status(404).json({
      success: false,
      message: "Banner not found.",
    });
  }

  return res.status(200).json({
    success: true,
    banner,
  });
});

// ======================================
// Update Banner
// ======================================

export const updateBanner = asyncHandler(async (req, res) => {
  const banner = await Banner.findOne({
    _id: req.params.id,
    isDeleted: false,
  });

  if (!banner) {
    return res.status(404).json({
      success: false,
      message: "Banner not found.",
    });
  }

  const data = req.body;

  // ==========================
  // Update Fields
  // ==========================

  if (data.title !== undefined) {
    banner.title = data.title;
  }

  if (data.subtitle !== undefined) {
    banner.subtitle = data.subtitle;
  }

  if (data.description !== undefined) {
    banner.description = data.description;
  }

  if (data.buttonText !== undefined) {
    banner.buttonText = data.buttonText;
  }

  if (data.redirectUrl !== undefined) {
    banner.redirectUrl = data.redirectUrl;
  }

  if (data.displayOrder !== undefined) {
    banner.displayOrder = data.displayOrder;
  }

  if (data.startDate !== undefined) {
    banner.startDate = data.startDate;
  }

  if (data.endDate !== undefined) {
    banner.endDate = data.endDate;
  }

  if (data.isActive !== undefined) {
    banner.isActive = data.isActive;
  }

  banner.updatedBy = req.user._id;

  // ==========================
  // Desktop Image
  // ==========================

  if (req.files?.image?.[0]) {
    if (banner.image?.public_id) {
      await deleteImage(banner.image.public_id);
    }

    const result = await uploadImage(
      req.files.image[0],
      "fashion-store/banners",
    );

    banner.image = {
      url: result.secure_url,
      public_id: result.public_id,
    };
  }

  // ==========================
  // Mobile Image
  // ==========================

  if (req.files?.mobileImage?.[0]) {
    if (banner.mobileImage?.public_id) {
      await deleteImage(banner.mobileImage.public_id);
    }

    const result = await uploadImage(
      req.files.mobileImage[0],
      "fashion-store/banners",
    );

    banner.mobileImage = {
      url: result.secure_url,
      public_id: result.public_id,
    };
  }

  await banner.save();

  return res.status(200).json({
    success: true,
    message: "Banner updated successfully.",
    banner,
  });
});

// ======================================
// Delete Banner
// ======================================

export const deleteBanner = asyncHandler(async (req, res) => {
  const banner = await Banner.findOne({
    _id: req.params.id,
    isDeleted: false,
  });

  if (!banner) {
    return res.status(404).json({
      success: false,
      message: "Banner not found.",
    });
  }

  banner.isDeleted = true;

  banner.updatedBy = req.user._id;

  await banner.save();

  return res.status(200).json({
    success: true,
    message: "Banner deleted successfully.",
  });
});

// ======================================
// Toggle Banner Status
// ======================================

export const toggleBannerStatus = asyncHandler(async (req, res) => {
  const banner = await Banner.findOne({
    _id: req.params.id,
    isDeleted: false,
  });

  if (!banner) {
    return res.status(404).json({
      success: false,
      message: "Banner not found.",
    });
  }

  banner.isActive = req.body.isActive;

  banner.updatedBy = req.user._id;

  await banner.save();

  return res.status(200).json({
    success: true,
    message: `Banner ${
      banner.isActive ? "activated" : "deactivated"
    } successfully.`,
    banner,
  });
});

// ======================================
// Get Active Banners (Public)
// ======================================

export const getActiveBanners = asyncHandler(async (req, res) => {
  const now = new Date();

  const banners = await Banner.find({
    isDeleted: false,
    isActive: true,

    startDate: {
      $lte: now,
    },

    $or: [
      {
        endDate: null,
      },
      {
        endDate: {
          $gte: now,
        },
      },
    ],
  }).sort({
    displayOrder: 1,
    createdAt: -1,
  });

  return res.status(200).json({
    success: true,
    banners,
  });
});
