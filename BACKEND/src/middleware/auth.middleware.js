import jwt from "jsonwebtoken";
import User from "../models/User.js";

// const protect = async (req, res, next) => {
//   console.log("Protect middleware called");
//   let token;

//   // Read token from cookie
//   if (req.cookies?.accessToken) {
//     token = req.cookies.accessToken;
//   }

//   // Optional: Also support Bearer token
//   if (
//     !token &&
//     req.headers.authorization &&
//     req.headers.authorization.startsWith("Bearer ")
//   ) {
//     token = req.headers.authorization.split(" ")[1];
//   }

//   if (!token) {
//     return res.status(401).json({
//       success: false,
//       message: "Please login",
//     });
//   }

//   console.log("access-", process.env.JWT_ACCESS_SECRET);

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

//     req.user = await User.findById(decoded.userId).select("-password");

//     next();
//   } catch (error) {
//     console.log("JWT Error:", error);

//     return res.status(401).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// export default protect;


const protect = async (req, res, next) => {
  console.log("Protect middleware called");

  let token;

  if (req.cookies?.accessToken) {
    token = req.cookies.accessToken;
    console.log("Token found in cookie");
  }

  if (
    !token &&
    req.headers.authorization?.startsWith("Bearer ")
  ) {
    token = req.headers.authorization.split(" ")[1];
    console.log("Token found in Authorization header");
  }

  if (!token) {
    console.log("No token received");

    return res.status(401).json({
      success: false,
      message: "Please login",
    });
  }

  console.log("JWT Secret:", process.env.JWT_ACCESS_SECRET);

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_ACCESS_SECRET
    );

    console.log("Decoded:", decoded);

    const user = await User.findById(decoded.userId).select("-password");

    console.log("User:", user);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    req.user = user;

    next();
  } catch (error) {
    console.log("JWT Error:", error);

    return res.status(401).json({
      success: false,
      message: error.message,
    });
  }
};

export default protect;
