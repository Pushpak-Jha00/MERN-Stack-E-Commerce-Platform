import api from "./axios";

// Get All Users
export const getUsers = async (params = {}) => {
  const { data } = await api.get("/admin/users", {
    params,
  });

  return data;
};

// Get Single User
export const getUserById = async (id) => {
  const { data } = await api.get(`/admin/users/${id}`);

  return data;
};

// Update User
export const updateUser = async (id, userData) => {
  const { data } = await api.put(`/admin/users/${id}`, userData);

  return data;
};

// Activate / Deactivate
export const toggleUserStatus = async (id) => {
  const { data } = await api.patch(`/admin/users/${id}/status`);

  return data;
};

// Delete User
export const deleteUser = async (id) => {
  const { data } = await api.delete(`/admin/users/${id}`);

  return data;
};
