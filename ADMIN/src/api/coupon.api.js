import api from "./axios";

// Get All Coupons (Admin)
export const getCoupons = async () => {
  const { data } = await api.get("/coupons/admin");
  return data;
};

// Get Single Coupon
export const getCouponById = async (id) => {
  const { data } = await api.get(`/coupons/admin/${id}`);
  return data;
};

// Create Coupon
export const createCoupon = async (couponData) => {
  const { data } = await api.post("/coupons", couponData);
  return data;
};

// Update Coupon
export const updateCoupon = async (id, couponData) => {
  const { data } = await api.put(`/coupons/${id}`, couponData);

  return data;
};

// Activate / Deactivate
export const toggleCouponStatus = async (id) => {
  const { data } = await api.patch(`/coupons/${id}/status`);

  return data;
};

// Soft Delete
export const deleteCoupon = async (id) => {
  const { data } = await api.delete(`/coupons/${id}`);

  return data;
};
