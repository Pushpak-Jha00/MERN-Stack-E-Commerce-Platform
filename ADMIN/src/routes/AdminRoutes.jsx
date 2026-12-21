import { Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";
import AdminLayout from "../layouts/AdminLayout";

import LoginPage from "../pages/auth/LoginPage";
import DashboardPage from "../pages/dashboard/DashboardPage";

import ProductsPage from "../pages/products/ProductsPage";
import CreateProductPage from "../pages/products/CreateProductPage";
import EditProductPage from "../pages/products/EditProductPage";

import CategoriesPage from "../pages/categories/CategoriesPage";
import CreateCategoryPage from "../pages/categories/CreateCategoryPage";
import EditCategoryPage from "../pages/categories/EditCategoryPage";

import OrdersPage from "../pages/orders/OrdersPage.jsx";
import OrderDetailsPage from "../pages/orders/OrderDetailsPage.jsx";

import BrandsPage from "../pages/brands/BrandsPage.jsx";
import CreateBrandPage from "../pages/brands/CreateBrandPage.jsx";
import EditBrandPage from "../pages/brands/EditBrandPage.jsx";

import CouponsPage from "../pages/coupons/CouponsPage.jsx";
import CreateCouponPage from "../pages/coupons/CreateCouponPage.jsx";
import EditCouponPage from "../pages/coupons/EditCouponPage.jsx";

import UsersPage from "../pages/users/UsersPage";
import UserDetailsPage from "../pages/users/UserDetailsPage";
import EditUserPage from "../pages/users/EditUserPage";

import ReturnsPage from "../pages/returns/ReturnsPage";
import ReturnDetailsPage from "../pages/returns/ReturnDetailsPage";

import SettingsPage from "../pages/settings/SettingsPage.jsx";

import OffersPage from "../pages/offers/OffersPage";
import OfferForm from "../pages/offers/OfferForm";

import BannersPage from "../pages/Banner/BannersPage";
import CreateBannerPage from "../pages/Banner/CreateBannerPage";
import EditBannerPage from "../pages/Banner/EditBannerPage";

import SubscribersPage from "../pages/newsLatter/SubscribersPage.jsx";

const AdminRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<LoginPage />} />

      {/* Protected Routes */}
      <Route
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        {/* Dashboard */}
        <Route path="/dashboard" element={<DashboardPage />} />

        {/* Product Routes */}
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/create" element={<CreateProductPage />} />
        <Route path="/products/:id/edit" element={<EditProductPage />} />

        {/* Category Routes */}
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/categories/create" element={<CreateCategoryPage />} />
        <Route path="/categories/:id/edit" element={<EditCategoryPage />} />

        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/orders/:id" element={<OrderDetailsPage />} />

        <Route path="/brands" element={<BrandsPage />} />
        <Route path="/brands/create" element={<CreateBrandPage />} />
        <Route path="/brands/:id/edit" element={<EditBrandPage />} />

        <Route path="/coupons" element={<CouponsPage />} />
        <Route path="/coupons/create" element={<CreateCouponPage />} />
        <Route path="/coupons/:id/edit" element={<EditCouponPage />} />

        <Route path="/users" element={<UsersPage />} />

        <Route path="/users/:id" element={<UserDetailsPage />} />

        <Route path="/users/:id/edit" element={<EditUserPage />} />

        <Route path="/returns" element={<ReturnsPage />} />

        <Route path="/returns/:id" element={<ReturnDetailsPage />} />

        <Route path="/settings" element={<SettingsPage />} />

        <Route path="/banners" element={<BannersPage />} />

        <Route path="/banners/create" element={<CreateBannerPage />} />

        <Route path="/banners/:id/edit" element={<EditBannerPage />} />

        <Route path="/offers" element={<OffersPage />} />

        <Route path="/offers/create" element={<OfferForm />} />

        <Route path="/offers/edit/:id" element={<OfferForm />} />

        <Route path="/newsletter" element={<SubscribersPage />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default AdminRoutes;
