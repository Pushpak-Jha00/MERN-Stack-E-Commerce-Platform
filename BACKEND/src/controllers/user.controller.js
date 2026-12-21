import User from "../models/User.js";
import asyncHandler from "../utils/asyncHadler.js";
import { uploadImage, deleteImage } from "../utils/cloudinary.js";

export const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select("-password");

  return res.status(200).json({
    success: true,
    user,
  });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const { firstName, lastName, phone } = req.body;

  const user = await User.findById(req.user._id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found.",
    });
  }

  user.firstName = firstName;
  user.lastName = lastName;
  user.phone = phone || "";

  await user.save();

  return res.status(200).json({
    success: true,
    message: "Profile updated successfully.",
    user,
  });
});

export const updateAvatar = asyncHandler(async (req, res) => {
  console.log("req.file =", req.file);
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "Avatar image is required.",
    });
  }

  const user = await User.findById(req.user._id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found.",
    });
  }

  if (user.avatarPublicId) {
    await deleteImage(user.avatarPublicId);
  }

  const result = await uploadImage(req.file, "avatars");
  // console.log("req.file:", req.file);

  user.avatar = result.secure_url;
  user.avatarPublicId = result.public_id;

  await user.save();

  return res.status(200).json({
    success: true,
    message: "Avatar updated successfully.",
    avatar: user.avatar,
  });
});

// ADMIN CONTROLLER TO MANAGE USERS
// ======================================
// Admin - Get All Users
// ======================================
export const getAllUsers = asyncHandler(async (req, res) => {
  const {
    page = 1,
    limit = 10,
    search = "",
    role,
    status,
  } = req.query;

  const query = {};

  // Search
  if (search) {
    query.$or = [
      {
        firstName: {
          $regex: search,
          $options: "i",
        },
      },
      {
        lastName: {
          $regex: search,
          $options: "i",
        },
      },
      {
        email: {
          $regex: search,
          $options: "i",
        },
      },
      {
        phone: {
          $regex: search,
          $options: "i",
        },
      },
    ];
  }

  // Role
  if (role) {
    query.role = role;
  }

  // Status
  if (status !== undefined && status !== "") {
    query.isActive = status === "ACTIVE";
  }

  const skip = (Number(page) - 1) * Number(limit);

  const totalUsers = await User.countDocuments(query);

  const users = await User.find(query)
    .select("-password")
    .sort({
      createdAt: -1,
    })
    .skip(skip)
    .limit(Number(limit));

  res.status(200).json({
    success: true,
    users,
    page: Number(page),
    totalPages: Math.ceil(totalUsers / limit),
    totalUsers,
  });
});

// ======================================
// Admin - Get Single User
// ======================================
export const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  res.status(200).json({
    success: true,
    user,
  });
});

// ======================================
// Admin - Update User
// ======================================
export const updateUser = asyncHandler(async (req, res) => {
  const { firstName, lastName, phone, role } = req.body;

  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  // Update fields
  if (firstName !== undefined) {
    user.firstName = firstName;
  }

  if (lastName !== undefined) {
    user.lastName = lastName;
  }

  if (phone !== undefined) {
    user.phone = phone;
  }

  if (role !== undefined) {
    user.role = role;
  }

  await user.save();

  res.status(200).json({
    success: true,
    message: "User updated successfully.",
    user,
  });
});

// ======================================
// Admin - Activate / Deactivate User
// ======================================
export const toggleUserStatus = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found.",
    });
  }

  // Prevent admin from disabling themselves
  if (user._id.toString() === req.user._id.toString()) {
    return res.status(400).json({
      success: false,
      message: "You cannot deactivate your own account.",
    });
  }

  user.isActive = !user.isActive;

  await user.save();

  return res.status(200).json({
    success: true,
    message: `User ${
      user.isActive ? "activated" : "deactivated"
    } successfully.`,
    user,
  });
});

// ======================================
// Admin - Soft Delete User
// ======================================
export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found.",
    });
  }

  // Prevent deleting yourself
  if (user._id.toString() === req.user._id.toString()) {
    return res.status(400).json({
      success: false,
      message: "You cannot delete your own account.",
    });
  }

  // Prevent deleting another Super Admin
  if (user.role === "SUPER_ADMIN") {
    return res.status(400).json({
      success: false,
      message: "Super Admin account cannot be deleted.",
    });
  }

  user.isActive = false;

  await user.save();

  return res.status(200).json({
    success: true,
    message: "User deleted successfully.",
  });
});
