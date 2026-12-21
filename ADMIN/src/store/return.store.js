import { create } from "zustand";
import { toast } from "react-hot-toast";

import {
  getReturnRequests,
  updateReturnRequest,
  getReturnRequestById,
} from "../api/return.api";

const useReturnStore = create((set, get) => ({
  returns: [],
  filteredReturns: [],
  selectedReturn: null,

  loading: false,

  // Filters
  search: "",
  type: "",
  status: "",

  // ============================
  // Fetch Return Requests
  // ============================
  fetchReturns: async () => {
    try {
      set({ loading: true });

      const res = await getReturnRequests();

      set({
        returns: res.orders,
        filteredReturns: res.orders,
        loading: false,
      });
    } catch (error) {
      set({ loading: false });

      toast.error(
        error.response?.data?.message || "Failed to fetch return requests.",
      );
    }
  },

  // ============================
  // Fetch Single Return
  // ============================
  fetchReturnById: async (id) => {
    try {
      set({ loading: true });

      const res = await getReturnRequestById(id);

      set({
        selectedReturn: res.order,
        loading: false,
      });
    } catch (error) {
      set({ loading: false });

      toast.error(
        error.response?.data?.message || "Failed to load return request.",
      );
    }
  },

  // ============================
  // Select Return
  // ============================
  selectReturn: (order) => {
    set({
      selectedReturn: order,
    });
  },

  // ============================
  // Clear Selected
  // ============================
  clearSelectedReturn: () => {
    set({
      selectedReturn: null,
    });
  },

  // ============================
  // Update Request
  // ============================
  updateRequest: async (id, action) => {
    try {
      const res = await updateReturnRequest(id, action);

      set((state) => {
        const updatedReturns = state.returns.map((item) =>
          item._id === id ? res.order : item,
        );

        return {
          returns: updatedReturns,

          filteredReturns: updatedReturns,

          selectedReturn:
            state.selectedReturn?._id === id ? res.order : state.selectedReturn,
        };
      });

      await get().fetchReturns();

      toast.success(res.message);

      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update request.");

      return false;
    }
  },

  setFilters: (filters) =>
    set((state) => ({
      ...state,
      ...filters,
    })),

  filterReturns: () =>
    set((state) => {
      let filtered = [...state.returns];

      // Search
      if (state.search) {
        filtered = filtered.filter(
          (order) =>
            order._id.toLowerCase().includes(state.search.toLowerCase()) ||
            `${order.user?.firstName ?? ""} ${order.user?.lastName ?? ""}`
              .toLowerCase()
              .includes(state.search.toLowerCase()),
        );
      }

      // Type
      if (state.type) {
        filtered = filtered.filter((order) => {
          if (state.type === "RETURN") {
            return order.orderStatus.startsWith("RETURN");
          }

          return order.orderStatus.startsWith("REPLACEMENT");
        });
      }

      // Status
      if (state.status) {
        filtered = filtered.filter(
          (order) => order.orderStatus === state.status,
        );
      }

      return {
        filteredReturns: filtered,
      };
    }),
}));

export default useReturnStore;
