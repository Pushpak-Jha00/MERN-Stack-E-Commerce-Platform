import Coupon from "../models/Coupon.js";
import CouponUsage from "../models/CouponUsage.js";
import asyncHandler from "../utils/asyncHadler.js";

export const createCoupon = asyncHandler(async (req, res) => {
  const exists = await Coupon.findOne({
    code: req.body.code.toUpperCase(),
  });

  if (exists) {
    return res.status(400).json({
      success: false,
      message: "Coupon already exists",
    });
  }

  const coupon = await Coupon.create({
    ...req.body,
    code: req.body.code.toUpperCase(),
  });

  res.status(201).json({
    success: true,
    message: "Coupon created successfully",
    coupon,
  });
});

export const getCoupons = asyncHandler(async (req, res) => {
  const today = new Date();

  const coupons = await Coupon.find({
    isActive: true,
    startDate: { $lte: today },
    expiryDate: { $gte: today },
  }).sort({
    createdAt: -1,
  });

  res.status(200).json({
    success: true,
    coupons,
  });
});

export const getAdminCoupons = asyncHandler(async (req, res) => {
  const coupons = await Coupon.find().sort({
    createdAt: -1,
  });

  res.status(200).json({
    success: true,
    coupons,
  });
});

export const updateCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findById(req.params.id);

  if (!coupon) {
    return res.status(404).json({
      success: false,
      message: "Coupon not found",
    });
  }

  Object.assign(coupon, req.body);

  if (req.body.code) {
    coupon.code = req.body.code.toUpperCase();
  }

  await coupon.save();

  res.status(200).json({
    success: true,
    message: "Coupon updated successfully",
    coupon,
  });
});

export const toggleCouponStatus = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findById(req.params.id);

  if (!coupon) {
    return res.status(404).json({
      success: false,
      message: "Coupon not found",
    });
  }

  coupon.isActive = !coupon.isActive;

  await coupon.save();

  res.status(200).json({
    success: true,
    message: `Coupon ${
      coupon.isActive ? "activated" : "deactivated"
    } successfully`,
    coupon,
  });
});

export const deleteCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findById(req.params.id);

  if (!coupon) {
    return res.status(404).json({
      success: false,
      message: "Coupon not found",
    });
  }

  coupon.isActive = false;

  await coupon.save();

  res.status(200).json({
    success: true,
    message: "Coupon deleted successfully",
  });
});

export const getAdminCouponById = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findById(req.params.id);

  if (!coupon) {
    return res.status(404).json({
      success: false,
      message: "Coupon not found",
    });
  }

  res.status(200).json({
    success: true,
    coupon,
  });
});

export const getAvailableCoupons = asyncHandler(async (req, res) => {
  const today = new Date();

  const coupons = await Coupon.find({
    isActive: true,
    startDate: { $lte: today },
    expiryDate: { $gte: today },
  }).sort({
    createdAt: -1,
  });

  res.status(200).json({
    success: true,
    coupons,
  });
});
