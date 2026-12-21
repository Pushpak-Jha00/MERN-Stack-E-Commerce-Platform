import { create } from "zustand";
import toast from "react-hot-toast";

import {
  getOrders,
  getOrderById,
  updateOrderStatus,
  processRefund,
} from "../api/order.api";

const useOrderStore = create((set, get) => ({
  orders: [],
  selectedOrder: null,

  loading: false,

  page: 1,
  totalPages: 1,
  totalOrders: 0,

  fetchOrders: async (page = 1) => {
    try {
      set({ loading: true });

      const res = await getOrders(page);

      set({
        orders: res.orders,
        page: res.page,
        totalPages: res.totalPages,
        totalOrders: res.totalOrders,
        loading: false,
      });
    } catch (error) {
      set({ loading: false });

      toast.error(error.response?.data?.message || "Failed to fetch orders.");
    }
  },

  fetchOrderById: async (id) => {
    try {
      set({ loading: true });

      const res = await getOrderById(id);

      set({
        selectedOrder: res.order,
        loading: false,
      });
    } catch (error) {
      set({ loading: false });

      toast.error(error.response?.data?.message || "Failed to fetch order.");
    }
  },

  changeOrderStatus: async (id, orderStatus) => {
    try {
      const res = await updateOrderStatus(id, { orderStatus });

      toast.success(res.message);

      await get().fetchOrderById(id);

      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update order.");

      return false;
    }
  },

  refundOrder: async (id) => {
    try {
      const res = await processRefund(id);

      toast.success(res.message);

      await get().fetchOrderById(id);

      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Refund failed.");

      return false;
    }
  },
}));

export default useOrderStore;
