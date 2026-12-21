import express from "express";

import protect from "../middleware/auth.middleware.js";
import validate from "../middleware/validation.middleware.js";

import {
  createOrderValidation,
  replacementOrderValidation,
  returnOrderValidation,
  updateReturnRequestValidation,
} from "../validation/order.validation.js";

import {
  createOrder,
  getMyOrders,
  getOrderById,
  cancelOrder,
  returnOrder,
  requestReplacement,
  getAllReturnRequests,
  updateReturnRequest,
  getReturnById,
} from "../controllers/order.controller.js";

import isAdmin from "../middleware/admin.middleware.js";

const router = express.Router();

router.post("/", protect, validate(createOrderValidation), createOrder);

router.get("/my", protect, getMyOrders);
router.get("/returns", protect, isAdmin, getAllReturnRequests);

router.get("/returns/:id", protect, isAdmin, getReturnById);

router.get("/:id", protect, getOrderById);

router.patch("/:id/cancel", protect, cancelOrder);

router.post(
  "/:id/return",
  protect,
  validate(returnOrderValidation),
  returnOrder,
);

router.post(
  "/:id/replacement",
  protect,
  validate(replacementOrderValidation),
  requestReplacement,
);

router.patch(
  "/:id/return",
  protect,
  isAdmin,
  validate(updateReturnRequestValidation),
  updateReturnRequest,
);

export default router;
