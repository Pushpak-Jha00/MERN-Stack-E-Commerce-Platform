import express from "express";

import {
  addAddress,
  getMyAddresses,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
} from "../controllers/address.controller.js";

import protect from "../middleware/auth.middleware.js";
import validate from "../middleware/validation.middleware.js";

import { createAddressValidation } from "../validation/address.validation.js";

const router = express.Router();

router.post("/", protect, validate(createAddressValidation), addAddress);

router.get("/", protect, getMyAddresses);

router.put("/:id", protect, updateAddress);

router.delete("/:id", protect, deleteAddress);

router.patch("/:id/default", protect, setDefaultAddress);

export default router;
