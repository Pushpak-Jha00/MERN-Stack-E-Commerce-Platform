import { create } from "zustand";
import { toast } from "react-hot-toast";

import {
  getMyOrders,
  getOrderById,
  cancelOrder,
  requestReturn,
  requestReplacement,
} from "../api/order.api";

const useOrderStore = create((set, get) => ({
  orders: [],
  order: null,
  loading: false,

  fetchMyOrders: async () => {
    try {
      set({ loading: true });

      const { data } = await getMyOrders();

      set({
        orders: data.orders,
      });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch orders.");
    } finally {
      set({ loading: false });
    }
  },

  fetchOrderById: async (orderId) => {
    try {
      set({ loading: true });

      const { data } = await getOrderById(orderId);

      set({
        order: data.order,
      });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch order.");
    } finally {
      set({ loading: false });
    }
  },

  cancelOrder: async (orderId, reason) => {
    try {
      set({ loading: true });

      const { data } = await cancelOrder(orderId, {
        reason,
      });

      toast.success(data.message);

      set((state) => ({
        order: state.order?._id === orderId ? data.order : state.order,

        orders: state.orders.map((order) =>
          order._id === orderId ? data.order : order,
        ),
      }));

      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to cancel order.");

      return false;
    } finally {
      set({ loading: false });
    }
  },

  requestReturn: async (orderId, reason) => {
    try {
      set({ loading: true });

      const { data } = await requestReturn(orderId, {
        reason,
      });

      toast.success(data.message);

      set((state) => ({
        order: state.order?._id === orderId ? data.order : state.order,

        orders: state.orders.map((order) =>
          order._id === orderId ? data.order : order,
        ),
      }));

      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Return request failed.");

      return false;
    } finally {
      set({ loading: false });
    }
  },

  requestReplacement: async (orderId,  orderItemId, reason, replacementSize = "") => {
    try {
      set({ loading: true });

      const { data } = await requestReplacement(orderId, {
        orderItemId,
        reason,
        replacementSize,
      });

      toast.success(data.message);

      set((state) => ({
        order: state.order?._id === orderId ? data.order : state.order,

        orders: state.orders.map((order) =>
          order._id === orderId ? data.order : order,
        ),
      }));

      return true;
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Replacement request failed.",
      );

      return false;
    } finally {
      set({ loading: false });
    }
  },

  resetOrder: () =>
    set({
      order: null,
      orders: [],
    }),
}));

export default useOrderStore;
