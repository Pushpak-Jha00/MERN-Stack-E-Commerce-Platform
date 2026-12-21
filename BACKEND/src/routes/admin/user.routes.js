import express from "express";

import protect from "../../middleware/auth.middleware.js";
import superAdmin from "../../middleware/admin.middleware.js";
import {
  getAllUsers,
  getUserById,
  updateUser,
  toggleUserStatus,
  deleteUser,
} from "../../controllers/user.controller.js";

const router = express.Router();

router.use(protect, superAdmin);

router.get("/", getAllUsers);

router.get("/:id", getUserById);

router.put("/:id", updateUser);

router.patch("/:id/status", toggleUserStatus);

router.delete("/:id", deleteUser);

export default router;
