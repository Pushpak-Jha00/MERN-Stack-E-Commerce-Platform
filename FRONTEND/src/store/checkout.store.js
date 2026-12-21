import { create } from "zustand";
import { toast } from "react-hot-toast";

import { createOrder } from "../api/order.api";

import {
  checkoutSummary,
  createStripeCheckoutSession,
  getAvailableCoupons,
} from "../api/checkout.api";

const useCheckoutStore = create((set, get) => ({
  summary: null,
  selectedAddress: null,
  couponCode: "",
  availableCoupons: [],
  paymentMethod: "COD",
  loading: false,
  useWallet: false,

  setSelectedAddress: (address) =>
    set({
      selectedAddress: address,
    }),

  setCouponCode: (couponCode) =>
    set({
      couponCode,
    }),

  setPaymentMethod: (paymentMethod) =>
    set({
      paymentMethod,
    }),

  fetchCheckoutSummary: async () => {
    const { selectedAddress, couponCode, paymentMethod, useWallet } = get();

    if (!selectedAddress?._id) {
      toast.error("Please select an address.");
      return false;
    }

    try {
      set({ loading: true });

      const { data } = await checkoutSummary({
        addressId: selectedAddress._id,
        couponCode,
        paymentMethod,
        useWallet,
      });

      set({
        summary: data,
      });

      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load checkout.");

      return false;
    } finally {
      set({ loading: false });
    }
  },

  placeOrder: async () => {
    const { selectedAddress, couponCode, paymentMethod, useWallet } = get();

    if (!selectedAddress?._id) {
      toast.error("Please select an address.");
      return false;
    }

    try {
      set({ loading: true });

      const { data } = await createOrder({
        addressId: selectedAddress._id,
        paymentMethod,
        couponCode,
        useWallet,
      });

      toast.success(data.message);

      return data.order;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to place order.");

      return false;
    } finally {
      set({ loading: false });
    }
  },

startStripeCheckout: async () => {
  const { selectedAddress, couponCode, useWallet } = get();

  if (!selectedAddress?._id) {
    toast.error("Please select an address.");
    return false;
  }

  try {
    set({ loading: true });

    const { data } = await createStripeCheckoutSession({
      addressId: selectedAddress._id,
      couponCode,
      useWallet,
    });

    // ===============================
    // Wallet Only
    // ===============================
    if (data.walletOnly) {
      toast.success("Order placed successfully.");

      return data.order;
    }

    // ===============================
    // Stripe Payment
    // ===============================
    if (data.success && data.url) {
      window.location.href = data.url;
      return true;
    }

    return false;
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Stripe checkout failed.",
    );

    return false;
  } finally {
    set({ loading: false });
  }
},

  resetCheckout: () =>
    set({
      summary: null,
      selectedAddress: null,
      couponCode: "",
      paymentMethod: "COD",
      useWallet: false,
    }),

  fetchAvailableCoupons: async () => {
    try {
      const res = await getAvailableCoupons();

      set({
        availableCoupons: res.coupons,
      });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load coupons.");
    }
  },

  setUseWallet: (value) =>
    set({
      useWallet: value,
    }),
}));

export default useCheckoutStore;
