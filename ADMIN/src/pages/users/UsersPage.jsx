import { useEffect } from "react";
import { Link } from "react-router-dom";
import { UserPlus } from "lucide-react";

import useDebounce from "../../hooks/useDebounce";

import useUserStore from "../../store/user.store";

import UserTable from "../../components/users/UserTable";

import UserFilters from "../../components/users/UserFilters";
import { useState } from "react";

const UsersPage = () => {
  const {
    users,
    loading,
    page,
    totalPages,
    totalUsers,
    fetchUsers,
    toggleStatus,
    removeUser,
  } = useUserStore();

  const [search, setSearch] = useState("");

  const [role, setRole] = useState("");

  const [status, setStatus] = useState("");

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    fetchUsers({
      page: 1,
      search: debouncedSearch,
      role,
      status,
    });
  }, [debouncedSearch, role, status]);

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">Loading...</div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Users</h1>

          <p className="text-gray-500">Total Users : {totalUsers}</p>
        </div>

        {/* <Link
          to="/users/create"
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-white"
        >
          <UserPlus size={18} />
          Add User
        </Link> */}
      </div>

      <UserFilters
        search={search}
        role={role}
        status={status}
        onSearchChange={setSearch}
        onRoleChange={setRole}
        onStatusChange={setStatus}
      />

      {/* Table */}

      <UserTable
        users={users}
        onToggleStatus={toggleStatus}
        onDelete={removeUser}
      />

      {/* Pagination */}

      <div className="flex items-center justify-end gap-3">
        <button
          disabled={page === 1}
          onClick={() =>
            fetchUsers({
              page: page - 1,
              search: debouncedSearch,
              role,
              status,
            })
          }
          className="rounded border px-4 py-2 disabled:opacity-50"
        >
          Previous
        </button>

        <span>
          {page} / {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() =>
            fetchUsers({
              page: page + 1,
              search: debouncedSearch,
              role,
              status,
            })
          }
          className="rounded border px-4 py-2 disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default UsersPage;
