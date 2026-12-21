import jwt from "jsonwebtoken";
import User from "../models/User.js";
import asyncHandler from "../utils/asyncHadler.js";
import sendToken from "../utils/sendToken.js";
import { generateAccessToken } from "../utils/generateToken.js";

export const register = asyncHandler(async (req, res) => {
  const { firstName, lastName, email, phone, password } = req.body;

  const existingUser = await User.findOne({
    $or: [{ email }, { phone }],
  });

  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: "Email or phone already exists",
    });
  }

  const user = await User.create({
    firstName,
    lastName,
    email,
    phone,
    password,
  });

  sendToken(user, 201, "Registration Successful", res);
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Find user and include password
  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password",
    });
  }

  // Check password
  const isPasswordMatch = await user.comparePassword(password);

  if (!isPasswordMatch) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password",
    });
  }

  if (!user.isActive) {
    return res.status(403).json({
      success: false,
      message: "Your account has been deactivated. Please contact support.",
    });
  }

  // Update last login
  user.lastLogin = new Date();
  await user.save();

  sendToken(user, 200, "Login Successful", res);
});

export const logout = asyncHandler(async (req, res) => {
  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  };

  res.clearCookie("accessToken", cookieOptions);
  res.clearCookie("refreshToken", cookieOptions);

  res.status(200).json({
    success: true,
    message: "Logout Successful",
  });
});

export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,

    user: req.user,
  });
});

export const refreshToken = asyncHandler(async (req, res) => {
  console.log("===== REFRESH =====");
  console.log("Cookies:", req.cookies);

  const refreshToken = req.cookies.refreshToken;
  console.log("Refresh Token:", refreshToken);

  if (!refreshToken) {
    console.log("No refresh token");

    return res.status(401).json({
      success: false,
      message: "Refresh token is missing.",
    });
  }

  let decoded;

  try {
    decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

    console.log("Decoded:", decoded);
  } catch (error) {
    console.log("JWT Verify Error:", error.message);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired refresh token.",
    });
  }

  const user = await User.findById(decoded.userId);

  console.log("User:", user);

  if (!user) {
    console.log("User not found");

    return res.status(401).json({
      success: false,
      message: "User not found.",
    });
  }

  const accessToken = generateAccessToken(user._id, user.role);

  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 15 * 60 * 1000, // 15 minutes
  });

  return res.status(200).json({
    success: true,
    message: "Access token refreshed successfully.",
  });
});
