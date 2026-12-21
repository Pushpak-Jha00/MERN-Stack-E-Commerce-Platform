import { create } from "zustand";
import toast from "react-hot-toast";

import {
  getCoupons,
  getCouponById,
  createCoupon,
  updateCoupon,
  toggleCouponStatus,
  deleteCoupon,
} from "../api/coupon.api";

const useCouponStore = create((set, get) => ({
  coupons: [],
  selectedCoupon: null,

  loading: false,

  // ===============================
  // Get All Coupons
  // ===============================
  fetchCoupons: async () => {
    try {
      set({ loading: true });

      const res = await getCoupons();

      set({
        coupons: res.coupons,
        loading: false,
      });
    } catch (error) {
      set({ loading: false });

      toast.error(error.response?.data?.message || "Failed to fetch coupons.");
    }
  },

  // ===============================
  // Get Single Coupon
  // ===============================
  fetchCouponById: async (id) => {
    try {
      set({ loading: true });

      const res = await getCouponById(id);

      set({
        selectedCoupon: res.coupon,
        loading: false,
      });
    } catch (error) {
      set({ loading: false });

      toast.error(error.response?.data?.message || "Failed to fetch coupon.");
    }
  },

  // ===============================
  // Create Coupon
  // ===============================
  addCoupon: async (couponData) => {
    try {
      set({ loading: true });

      const res = await createCoupon(couponData);

      set((state) => ({
        coupons: [res.coupon, ...state.coupons],
        loading: false,
      }));

      toast.success(res.message);

      return true;
    } catch (error) {
      set({ loading: false });

      toast.error(error.response?.data?.message || "Failed to create coupon.");

      return false;
    }
  },

  // ===============================
  // Update Coupon
  // ===============================
  editCoupon: async (id, couponData) => {
    try {
      set({ loading: true });

      const res = await updateCoupon(id, couponData);

      set((state) => ({
        coupons: state.coupons.map((coupon) =>
          coupon._id === id ? res.coupon : coupon,
        ),

        selectedCoupon: res.coupon,

        loading: false,
      }));

      toast.success(res.message);

      return true;
    } catch (error) {
      set({ loading: false });

      toast.error(error.response?.data?.message || "Failed to update coupon.");

      return false;
    }
  },

  // ===============================
  // Activate / Deactivate
  // ===============================
  toggleStatus: async (id) => {
    try {
      const res = await toggleCouponStatus(id);

      console.log(res);
      console.log(res.coupon);

      set((state) => ({
        coupons: state.coupons.map((coupon) =>
          coupon._id === id ? res.coupon : coupon,
        ),

        selectedCoupon:
          state.selectedCoupon?._id === id ? res.coupon : state.selectedCoupon,
      }));

      toast.success(res.message);

      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update status.");

      return false;
    }
  },

  // ===============================
  // Delete Coupon
  // ===============================
  removeCoupon: async (id) => {
    try {
      const res = await deleteCoupon(id);

      set((state) => ({
        coupons: state.coupons.map((coupon) =>
          coupon._id === id
            ? {
                ...coupon,
                isActive: false,
              }
            : coupon,
        ),
      }));

      toast.success(res.message);

      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete coupon.");

      return false;
    }
  },

  // ===============================
  // Clear Selected Coupon
  // ===============================
  clearSelectedCoupon: () => {
    set({
      selectedCoupon: null,
    });
  },
}));

export default useCouponStore;
