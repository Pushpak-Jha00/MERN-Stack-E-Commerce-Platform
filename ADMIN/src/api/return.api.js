import api from "./axios";

// ======================================
// Get All Return / Replacement Requests
// ======================================
export const getReturnRequests = async (params = {}) => {
  const { data } = await api.get("/orders/returns", {
    params,
  });

  return data;
};

// ======================================
// Approve / Reject Return / Replacement
// ======================================
export const updateReturnRequest = async (id, action) => {
  const { data } = await api.patch(`/orders/${id}/return`, {
    action,
  });

  return data;
};

// ======================================
// Get Return Request By Id
// ======================================
export const getReturnRequestById = async (id) => {
  const { data } = await api.get(`/orders/returns/${id}`);

  return data;
};
