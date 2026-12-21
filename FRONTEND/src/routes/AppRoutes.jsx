import { BrowserRouter, Routes, Route } from "react-router-dom";

// ======================================
// Layouts
// ======================================

import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";

// ======================================
// Route Guards
// ======================================

import PrivateRoute from "./PrivateRoute";
import GuestRoute from "./GuestRoute";

// ======================================
// Common Components
// ======================================

import ScrollToTop from "../components/common/ScrollToTop";
import FloatingActions from "../components/common/FloatingActions";

// ======================================
// Public Pages
// ======================================

import HomePage from "../components/home/HomePage";
import ShopPage from "../pages/Shop/ShopPage";
import ProductDetailsPage from "../pages/Product/ProductDetailsPage";

// ======================================
// Authentication Pages
// ======================================

import LoginPage from "../pages/Auth/LoginPage";
import RegisterPage from "../pages/Auth/RegisterPage";

// ======================================
// User Pages
// ======================================

import CartPage from "../pages/Cart/CartPage";
import CheckoutPage from "../pages/Checkout/CheckoutPage";

import WishlistPage from "../pages/user/WishlistPage";
import WalletPage from "../pages/user/WalletPage";

import OrdersPage from "../pages/Orders/OrdersPage";
import OrderDetailsPage from "../pages/Orders/OrderDetailsPage";

import NotificationsPage from "../pages/Notifications/NotificationsPage";

import ProfilePage from "../pages/Profile/ProfilePage";
import EditProfilePage from "../pages/Profile/EditProfilePage";

// ======================================
// Payment Pages
// ======================================

import PaymentSuccessPage from "../pages/payment/PaymentSuccessPage";
import PaymentCancelPage from "../pages/payment/PaymentCancelPage";
import OrderConfirmationPage from "../pages/orders/OrderConfirmationPage";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      {/* Global Components */}

      <ScrollToTop />

      <FloatingActions />

      <Routes>
        {/* ======================================
            Main Website Layout
        ====================================== */}

        <Route element={<MainLayout />}>
          {/* Public Routes */}

          <Route index element={<HomePage />} />

          <Route path="shop" element={<ShopPage />} />

          <Route path="product/:slug" element={<ProductDetailsPage />} />

          {/* Protected Routes */}

          <Route element={<PrivateRoute />}>
            {/* Shopping */}

            <Route path="cart" element={<CartPage />} />

            <Route path="checkout" element={<CheckoutPage />} />

            <Route path="wishlist" element={<WishlistPage />} />

            {/* Orders */}

            <Route path="orders">
              <Route index element={<OrdersPage />} />

              <Route path=":id" element={<OrderDetailsPage />} />
            </Route>

            {/* User */}

            <Route path="notifications" element={<NotificationsPage />} />

            <Route path="profile">
              <Route index element={<ProfilePage />} />

              <Route path="edit" element={<EditProfilePage />} />
            </Route>

            <Route path="wallet" element={<WalletPage />} />
          </Route>

          {/* Payment */}

          <Route path="payment/success" element={<PaymentSuccessPage />} />

          <Route path="payment/cancel" element={<PaymentCancelPage />} />

          <Route
            path="order-confirmation"
            element={<OrderConfirmationPage />}
          />
        </Route>

        {/* ======================================
            Authentication Layout
        ====================================== */}

        <Route element={<GuestRoute />}>
          <Route element={<AuthLayout />}>
            <Route path="login" element={<LoginPage />} />

            <Route path="register" element={<RegisterPage />} />
          </Route>
        </Route>

        {/* ======================================
            404 Page
        ====================================== */}

        {/* <Route path="*" element={<NotFoundPage />} /> */}
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
