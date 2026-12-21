import express from "express";

import {
  getAllOrders,
  getAdminOrderById,
  updateOrderStatus,
  processRefund,
} from "../../controllers/order.controller.js";

import protect from "../../middleware/auth.middleware.js";
import isAdmin from "../../middleware/admin.middleware.js";

import {
  updateOrderStatusValidation,
  processRefundValidation,
} from "../../validation/order.validation.js";
import validate from "../../middleware/validation.middleware.js";

const router = express.Router();

router.get("/", protect, isAdmin, getAllOrders);

router.get("/:id", protect, isAdmin, getAdminOrderById);

router.patch(
  "/:id/status",
  protect,
  isAdmin,
  validate(updateOrderStatusValidation),
  updateOrderStatus,
);

router.post(
  "/:id/refund",
  protect,
  isAdmin,
  validate(processRefundValidation),
  processRefund,
);

export default router;
