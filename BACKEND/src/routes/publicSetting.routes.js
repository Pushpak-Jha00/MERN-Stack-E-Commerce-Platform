import express from "express";

import { getSettings } from "../controllers/setting.controller.js";

const router = express.Router();

// Public Settings
router.get("/", getSettings);

export default router;
