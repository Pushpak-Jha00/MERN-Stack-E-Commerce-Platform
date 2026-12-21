import { create } from "zustand";

import {
  getDashboardStats,
  getMonthlySales,
  getTopProducts,
  getRecentOrders,
  getLowStockProducts,
} from "../api/dashboard.api";

const useDashboardStore = create((set) => ({
  stats: null,
  monthlySales: [],
  topProducts: [],
  recentOrders: [],
  lowStockProducts: [],
  loading: false,

  fetchDashboard: async () => {
    try {
      set({ loading: true });

      const [stats, monthlySales, topProducts, recentOrders, lowStockProducts] =
        await Promise.all([
          getDashboardStats(),
          getMonthlySales(),
          getTopProducts(),
          getRecentOrders(),
          getLowStockProducts(),
        ]);

      set({
        stats: stats.stats,
        monthlySales: monthlySales.monthlyData,
        topProducts: topProducts.products,
        recentOrders: recentOrders.orders,
        lowStockProducts: lowStockProducts.products,
        loading: false,
      });
    } catch (error) {
      console.error(error);

      set({
        loading: false,
      });
    }
  },
}));

export default useDashboardStore;
