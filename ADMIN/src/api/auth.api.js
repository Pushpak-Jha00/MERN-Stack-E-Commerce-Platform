import api from "./axios";

export const login = async (data) => {
  const res = await api.post("/auth/login", data);

  return res.data;
};

export const getMe = async () => {
  const res = await api.get("/auth/me");

  return res.data;
};

export const logout = async () => {
  const res = await api.post("/auth/logout");

  return res.data;
};

export const refreshToken = async () => {
  const res = await api.post("/auth/refresh");

  return res.data;
};