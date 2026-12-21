import { create } from "zustand";
import { toast } from "react-hot-toast";

import {
  getUsers,
  getUserById,
  updateUser,
  toggleUserStatus,
  deleteUser,
} from "../api/user.api";

const useUserStore = create((set) => ({
  users: [],
  selectedUser: null,

  page: 1,
  totalPages: 1,
  totalUsers: 0,

  search: "",

  role: "",

  status: "",

  loading: false,

  // ===============================
  // Get All Users
  // ===============================
  fetchUsers: async (page = 1, search = "", role = "", status = "") => {
    try {
      set({ loading: true });

      const res = await getUsers(page, search, role, status);

      set({
        users: res.users,
        page: res.page,
        totalPages: res.totalPages,
        totalUsers: res.totalUsers,
        loading: false,
      });
    } catch (error) {
      set({ loading: false });

      toast.error(error.response?.data?.message || "Failed to fetch users.");
    }
  },

  // ===============================
  // Get Single User
  // ===============================
  fetchUserById: async (id) => {
    try {
      set({ loading: true });

      const res = await getUserById(id);

      set({
        selectedUser: res.user,
        loading: false,
      });
    } catch (error) {
      set({ loading: false });

      toast.error(error.response?.data?.message || "Failed to fetch user.");
    }
  },

  // ===============================
  // Update User
  // ===============================
  editUser: async (id, userData) => {
    try {
      set({ loading: true });

      const res = await updateUser(id, userData);

      set((state) => ({
        users: state.users.map((user) => (user._id === id ? res.user : user)),
        selectedUser: res.user,
        loading: false,
      }));

      toast.success(res.message);

      return true;
    } catch (error) {
      set({ loading: false });

      toast.error(error.response?.data?.message || "Failed to update user.");

      return false;
    }
  },

  // ===============================
  // Activate / Deactivate
  // ===============================
  toggleStatus: async (id) => {
    try {
      const res = await toggleUserStatus(id);

      set((state) => ({
        users: state.users.map((user) => (user._id === id ? res.user : user)),

        selectedUser:
          state.selectedUser?._id === id ? res.user : state.selectedUser,
      }));

      toast.success(res.message);

      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update status.");

      return false;
    }
  },

  // ===============================
  // Delete User
  // ===============================
  removeUser: async (id) => {
    try {
      const res = await deleteUser(id);

      set((state) => ({
        users: state.users.map((user) =>
          user._id === id
            ? {
                ...user,
                isActive: false,
              }
            : user,
        ),
      }));

      toast.success(res.message);

      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete user.");

      return false;
    }
  },

  // ===============================
  // Clear Selected User
  // ===============================
  clearSelectedUser: () => {
    set({
      selectedUser: null,
    });
  },
}));

export default useUserStore;
