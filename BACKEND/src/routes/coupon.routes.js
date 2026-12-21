import express from "express";

import {
  createCoupon,
  getCoupons,
  getAdminCoupons,
  updateCoupon,
  toggleCouponStatus,
  deleteCoupon,
  getAdminCouponById,
  getAvailableCoupons,
} from "../controllers/coupon.controller.js";

import protect from "../middleware/auth.middleware.js";
import superAdmin from "../middleware/admin.middleware.js";
import validate from "../middleware/validation.middleware.js";

import { createCouponValidation } from "../validation/coupon.validation.js";

const router = express.Router();

/* User */
router.get("/", getCoupons);

/* Admin */
router.get("/admin", protect, superAdmin, getAdminCoupons);

router.post(
  "/",
  protect,
  superAdmin,
  validate(createCouponValidation),
  createCoupon,
);

router.get("/available", protect, getAvailableCoupons);

router.put("/:id", protect, superAdmin, updateCoupon);

router.get("/admin/:id", protect, superAdmin, getAdminCouponById);

router.patch("/:id/status", protect, superAdmin, toggleCouponStatus);

router.delete("/:id", protect, superAdmin, deleteCoupon);

export default router;
