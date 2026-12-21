import express from "express";

import upload from "../middleware/upload.middleware.js";

import {
  getSettings,
  updateSettings,
} from "../controllers/setting.controller.js";

import protect from "../middleware/auth.middleware.js";
import isAdmin from "../middleware/admin.middleware.js";
import validate from "../middleware/validation.middleware.js";

import { updateSettingsValidation } from "../validation/setting.validation.js";

const router = express.Router();

// ======================================
// Get Settings
// ======================================
router.get("/", protect, isAdmin, getSettings);

// ======================================
// Update Settings
// ======================================
router.put(
  "/",
  protect,
  isAdmin,
  upload.fields([
    {
      name: "logo",
      maxCount: 1,
    },
    {
      name: "favicon",
      maxCount: 1,
    },
  ]),
  validate(updateSettingsValidation),
  updateSettings,
);

export default router;
