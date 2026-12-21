import express from "express";

import {
  createBrand,
  getBrands,
  getAllBrandsAdmin,
  updateBrand,
  deleteBrand,
  restoreBrand,
  getAdminBrandById,
} from "../controllers/brand.controller.js";

import protect from "../middleware/auth.middleware.js";
import superAdmin from "../middleware/admin.middleware.js";
import upload from "../middleware/upload.middleware.js";
import validate from "../middleware/validation.middleware.js";
import { createBrandValidation } from "../validation/brand.validation.js";

const router = express.Router();

router.get("/", getBrands);

router.get("/admin", protect, superAdmin, getAllBrandsAdmin);

router.post(
  "/",
  protect,
  superAdmin,
  upload.single("logo"),
  validate(createBrandValidation),
  createBrand,
);

router.get("/admin/:id", protect, superAdmin, getAdminBrandById);

router.put("/:id", protect, superAdmin, upload.single("logo"), updateBrand);

router.put("/:id/restore", protect, superAdmin, restoreBrand);

router.delete("/:id", protect, superAdmin, deleteBrand);

export default router;
