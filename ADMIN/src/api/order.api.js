import api from "./axios";

export const getOrders = async (page = 1, limit = 10) => {
  const { data } = await api.get(`/admin/orders?page=${page}&limit=${limit}`);

  return data;
};

export const getOrderById = async (id) => {
  const { data } = await api.get(`/admin/orders/${id}`);

  return data;
};

export const updateOrderStatus = async (id, payload) => {
  const { data } = await api.patch(`/admin/orders/${id}/status`, payload);

  return data;
};

export const processRefund = async (id, payload) => {
  const { data } = await api.post(`/admin/orders/${id}/refund`, payload);

  return data;
};
