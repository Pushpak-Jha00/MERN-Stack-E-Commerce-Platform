import Setting from "../models/Setting.js";
import { uploadImage, deleteImage } from "../utils/cloudinary.js";

import asyncHandler from "../utils/asyncHadler.js";

// ======================================
// Get Settings
// ======================================
export const getSettings = asyncHandler(async (req, res) => {
  let settings = await Setting.findOne();

  // Create default settings if not found
  if (!settings) {
    settings = await Setting.create({});
  }

  return res.status(200).json({
    success: true,
    settings,
  });
});

// ======================================
// Update Settings
// ======================================
export const updateSettings = asyncHandler(async (req, res) => {
  let settings = await Setting.findOne();

  if (!settings) {
    settings = await Setting.create({});
  }

  // ==========================
  // General
  // ==========================
  if (req.body.general) {
    const general =
      typeof req.body.general === "string"
        ? JSON.parse(req.body.general)
        : req.body.general;

    settings.general = {
      ...settings.general.toObject(),
      ...general,
    };
  }

  // Logo
  if (req.files?.logo?.[0]) {
    if (settings.general.logo.public_id) {
      await deleteImage(settings.general.logo.public_id);
    }

    const result = await uploadImage(
      req.files.logo[0],
      "fashion-store/settings",
    );

    settings.general.logo = {
      public_id: result.public_id,
      url: result.secure_url,
    };
  }

  // Favicon
  if (req.files?.favicon?.[0]) {
    if (settings.general.favicon.public_id) {
      await deleteImage(settings.general.favicon.public_id);
    }

    const result = await uploadImage(
      req.files.favicon[0],
      "fashion-store/settings",
    );

    settings.general.favicon = {
      public_id: result.public_id,
      url: result.secure_url,
    };
  }

  // ==========================
  // Order
  // ==========================
  if (req.body.order) {
    settings.order = {
      ...settings.order.toObject(),
      ...req.body.order,
    };
  }

  // ==========================
  // Payment
  // ==========================
  if (req.body.payment) {
    settings.payment = {
      ...settings.payment.toObject(),
      ...req.body.payment,
    };
  }

  // ==========================
  // Returns
  // ==========================
  if (req.body.returns) {
    settings.returns = {
      ...settings.returns.toObject(),
      ...req.body.returns,
    };
  }

  // ==========================
  // Social
  // ==========================
  if (req.body.social) {
    settings.social = {
      ...settings.social.toObject(),
      ...req.body.social,
    };
  }

  // ==========================
  // SEO
  // ==========================
  if (req.body.seo) {
    settings.seo = {
      ...settings.seo.toObject(),
      ...req.body.seo,
    };
  }

  await settings.save();

  return res.status(200).json({
    success: true,
    message: "Settings updated successfully.",
    settings,
  });
});
