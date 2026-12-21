import api from "./axios";

export const getDashboardStats = async () => {
  const { data } = await api.get("/admin/dashboard/stats");
  return data;
};

export const getMonthlySales = async () => {
  const { data } = await api.get("/admin/dashboard/monthly-sales");
  return data;
};

export const getTopProducts = async () => {
  const { data } = await api.get("/admin/dashboard/top-products");
  return data;
};

export const getRecentOrders = async () => {
  const { data } = await api.get("/admin/dashboard/recent-orders");
  return data;
};

export const getLowStockProducts = async () => {
  const { data } = await api.get("/admin/dashboard/low-stock");
  return data;
};