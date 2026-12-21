import express from "express";

import {
  register,
  login,
  logout,
  getMe,
  refreshToken,

} from "../controllers/auth.controller.js";

import protect from "../middleware/auth.middleware.js";

import validate from "../middleware/validation.middleware.js";

import {
  registerValidation,
  loginValidation,
} from "../validation/auth.validation.js";

const router = express.Router();

router.post("/register", validate(registerValidation), register);
router.post("/login", validate(loginValidation), login);
router.post("/refresh", refreshToken);
router.post("/logout", logout);


router.get("/me", protect, getMe);


export default router;
