import express from "express";

import { getActiveOffers } from "../controllers/offer.controller.js";

const router = express.Router();

// ======================================
// Get Active Offers
// ======================================

router.get("/", getActiveOffers);

export default router;
