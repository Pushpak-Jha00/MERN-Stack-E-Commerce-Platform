import express from "express";

import { getActiveBanners } from "../controllers/banner.controller.js";

const router = express.Router();

// ======================================
// Get Active Banners
// ======================================

router.get("/", getActiveBanners);

export default router;
