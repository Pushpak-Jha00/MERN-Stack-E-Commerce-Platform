import api from "./axios";

// Get Settings
export const getSettings = async () => {
  const { data } = await api.get("/admin/settings");

  return data;
};

// Update Settings
export const updateSettings = async (formData) => {
  const { data } = await api.put("/admin/settings", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return data;
};
