import express from "express";

import protect from "../../middleware/auth.middleware.js";
import isAdmin from "../../middleware/admin.middleware.js";

import {
  getDashboardStats,
  getMonthlySales,
  getTopSellingProducts,
  getRecentOrders,
  getLowStockProducts,
} from "../../controllers/dashboard.controller.js";

const router = express.Router();

router.use(protect, isAdmin);

router.get("/stats", getDashboardStats);

router.get("/monthly-sales", getMonthlySales);

router.get("/top-products", getTopSellingProducts);

router.get("/recent-orders", getRecentOrders);

router.get("/low-stock", getLowStockProducts);

export default router;