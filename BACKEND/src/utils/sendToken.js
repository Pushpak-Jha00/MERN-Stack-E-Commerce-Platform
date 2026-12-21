import { generateAccessToken, generateRefreshToken } from "./generateToken.js";

const sendToken = (user, statusCode, message, res) => {
  const accessToken = generateAccessToken(user._id, user.role);
  const refreshToken = generateRefreshToken(user._id);

  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  };

  res.cookie("accessToken", accessToken, {
    ...cookieOptions,
    maxAge: 15 * 60 * 1000, // 15 minutes
  });

  res.cookie("refreshToken", refreshToken, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  const userData = user.toObject();
  delete userData.password;

  res.status(statusCode).json({
    success: true,
    message,
    user: userData,
  });
};

export default sendToken;
