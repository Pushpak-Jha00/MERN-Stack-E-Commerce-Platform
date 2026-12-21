import express from "express";

import protect from "../middleware/auth.middleware.js";

import {
  getWallet,
  getWalletTransactions,
} from "../controllers/wallet.controller.js";

const router = express.Router();

router.get("/", protect, getWallet);

router.get("/transactions", protect, getWalletTransactions);

export default router;
