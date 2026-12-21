import { SignJWT, jwtVerify } from "jose";
import env from "../config/env.js";

const accessSecret = new TextEncoder().encode(env.JWT_ACCESS_SECRET);
const refreshSecret = new TextEncoder().encode(env.JWT_REFRESH_SECRET);

export const generateAccessToken = async (userId, role) => {
  return await new SignJWT({
    userId,
    role,
  })
    .setProtectedHeader({
      alg: "HS256",
    })
    .setIssuedAt()
    .setExpirationTime(env.ACCESS_TOKEN_EXPIRE)
    .sign(accessSecret);
};

export const generateRefreshToken = async (userId) => {
  return await new SignJWT({
    userId,
  })
    .setProtectedHeader({
      alg: "HS256",
    })
    .setIssuedAt()
    .setExpirationTime(env.REFRESH_TOKEN_EXPIRE)
    .sign(refreshSecret);
};

export const verifyAccessToken = async (token) => {
  const { payload } = await jwtVerify(token, accessSecret);

  return payload;
};

export const verifyRefreshToken = async (token) => {
  const { payload } = await jwtVerify(token, refreshSecret);

  return payload;
};