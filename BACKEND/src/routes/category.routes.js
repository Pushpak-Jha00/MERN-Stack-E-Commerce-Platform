import express from "express";

import {
  createCategory,
  getCategories,
  getCategory,
  updateCategory,
  deleteCategory,
  restoreCategory,
  getAdminCategoryById,
  getAllCategoriesAdmin,
} from "../controllers/category.controller.js";

import protect from "../middleware/auth.middleware.js";
import superAdmin from "../middleware/admin.middleware.js";
import upload from "../middleware/upload.middleware.js";
import validate from "../middleware/validation.middleware.js";

import { createCategoryValidation } from "../validation/category.validation.js";

const router = express.Router();

router.get("/", getCategories);

router.get("/admin", protect, superAdmin, getAllCategoriesAdmin);

router.get("/admin/:id", protect, superAdmin, getAdminCategoryById);


router.get("/:slug", getCategory);

router.post(
  "/",
  protect,
  superAdmin,
  upload.single("image"),
  validate(createCategoryValidation),
  createCategory,
);

router.put("/:id", protect, superAdmin, upload.single("image"), updateCategory);

router.delete("/:id", protect, superAdmin, deleteCategory);

router.put("/:id/restore", protect, superAdmin, restoreCategory);

export default router;
