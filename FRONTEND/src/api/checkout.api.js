import axiosInstance from "./axios";

// Get checkout summary
export const checkoutSummary = (data) =>
  axiosInstance.post("/checkout/summary", data);

// Create Stripe Checkout Session
export const createStripeCheckoutSession = (data) =>
  axiosInstance.post("/payments/create-checkout-session", data);

export const getAvailableCoupons = async () => {
  const { data } = await axiosInstance.get("/coupons/available");
  return data;
};
