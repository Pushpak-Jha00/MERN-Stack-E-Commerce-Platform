import express from "express";

import protect from "../middleware/auth.middleware.js";

import validate from "../middleware/validation.middleware.js";

import {
  getProfile,
  updateAvatar,
  updateProfile,
} from "../controllers/user.controller.js";

import { updateProfileValidation } from "../validation/user.validation.js";

import upload from "../middleware/upload.middleware.js";

const router = express.Router();

router.get("/profile", protect, getProfile);

router.put(
  "/profile",
  protect,
  validate(updateProfileValidation),
  updateProfile,
);

router.patch("/profile/avatar", protect, upload.single("avatar"), updateAvatar);

export default router;
