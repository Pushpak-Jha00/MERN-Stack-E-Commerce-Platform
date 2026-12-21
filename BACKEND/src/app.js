import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

// Middleware
import errorMiddleware from "./middleware/error.middleware.js";

// User Routes
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import brandRoutes from "./routes/brand.routes.js";
import productRoutes from "./routes/product.routes.js";
import cartRoutes from "./routes/cart.routes.js";
import wishlistRoutes from "./routes/wishlist.routes.js";
import addressRoutes from "./routes/address.routes.js";
import couponRoutes from "./routes/coupon.routes.js";
import checkoutRoutes from "./routes/checkout.routes.js";
import orderRoutes from "./routes/order.routes.js";
import paymentRoutes from "./routes/payment.routes.js";
import walletRoutes from "./routes/wallet.routes.js";
import reviewRoutes from "./routes/review.routes.js";
import newsletterRoutes from "./routes/newsletter.routes.js";

// Admin Routes
import adminOrderRoutes from "./routes/admin/order.routes.js";
import dashboardRoutes from "./routes/admin/dashboard.routes.js";
import adminUserRoutes from "./routes/admin/user.routes.js";
import adminSettingRoutes from "./routes/setting.routes.js";
import publicSettingRoutes from "./routes/publicSetting.routes.js";
import adminBannerRoutes from "./routes/admin/banner.routes.js";

import offerRoutes from "./routes/offer.routes.js";
import adminOfferRoutes from "./routes/admin/offer.routes.js";
import publicBannerRoutes from "./routes/banner.routes.js";
import adminNewsletterRoutes from "./routes/admin/newsletter.routes.js";

// Optional (Uncomment if created)
import notificationRoutes from "./routes/notification.routes.js";
// import bannerRoutes from "./routes/banner.routes.js";
// import adminBannerRoutes from "./routes/admin/banner.routes.js";

const app = express();

/* ======================================
   Security Middleware
====================================== */

app.use(helmet());

app.use(
  cors({
    origin: [process.env.CLIENT_URL, process.env.ADMIN_URL],
    credentials: true,
  }),
);

// app.use(
//   rateLimit({
//     windowMs: 15 * 60 * 1000, // 15 minutes
//     limit: 100,
//   }),
// );

/* ======================================
   Stripe Webhook
   (Enable only if using webhooks)
====================================== */

// app.use(
//   "/api/payments/webhook",
//   express.raw({ type: "application/json" })
// );

/* ======================================
   Global Middleware
====================================== */

app.use(compression());

app.use(morgan("dev"));

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

/* ======================================
   Health Check
====================================== */

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Fashion E-Commerce API is running 🚀",
  });
});

/* ======================================
   User Routes
====================================== */

app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes);

app.use("/api/categories", categoryRoutes);

app.use("/api/brands", brandRoutes);

app.use("/api/products", productRoutes);

app.use("/api/cart", cartRoutes);

app.use("/api/wishlist", wishlistRoutes);

app.use("/api/address", addressRoutes);

app.use("/api/coupons", couponRoutes);

app.use("/api/checkout", checkoutRoutes);

app.use("/api/orders", orderRoutes);

app.use("/api/payments", paymentRoutes);

app.use("/api/wallet", walletRoutes);

app.use("/api/reviews", reviewRoutes);

app.use("/api/settings", publicSettingRoutes);

app.use("/api/offers", offerRoutes);

app.use("/api/banners", publicBannerRoutes);

app.use("/api/newsletter", newsletterRoutes);

// Optional
app.use("/api/notifications", notificationRoutes);


/* ======================================
   Admin Routes
====================================== */

app.use("/api/admin/orders", adminOrderRoutes);

app.use("/api/admin/dashboard", dashboardRoutes);

app.use("/api/admin/users", adminUserRoutes);

app.use("/api/admin/settings", adminSettingRoutes);

app.use("/api/admin/offers", adminOfferRoutes);

app.use("/api/admin/banners", adminBannerRoutes);


app.use("/api/admin/newsletter", adminNewsletterRoutes);


/* ======================================
   404 Route
====================================== */

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found.",
  });
});

/* ======================================
   Global Error Handler
====================================== */

app.use(errorMiddleware);

export default app;
