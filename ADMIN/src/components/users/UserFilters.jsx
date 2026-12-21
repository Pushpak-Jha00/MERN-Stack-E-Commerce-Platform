import { Search } from "lucide-react";

const UserFilters = ({
  search,
  role,
  status,
  onSearchChange,
  onRoleChange,
  onStatusChange,
}) => {
  return (
    <div className="rounded-xl bg-white p-5 shadow">
      <div className="grid gap-4 md:grid-cols-3">
        {/* Search */}

        <div className="relative">
          <Search size={18} className="absolute left-3 top-3.5 text-gray-400" />

          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search users..."
            className="w-full rounded-lg border py-3 pl-10 pr-3 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        {/* Role */}

        <select
          value={role}
          onChange={(e) => onRoleChange(e.target.value)}
          className="rounded-lg border p-3 focus:border-indigo-500 focus:outline-none"
        >
          <option value="">All Roles</option>

          <option value="CUSTOMER">Customer</option>

          <option value="SUPER_ADMIN">Super Admin</option>
        </select>

        {/* Status */}

        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          className="rounded-lg border p-3 focus:border-indigo-500 focus:outline-none"
        >
          <option value="">All Status</option>

          <option value="ACTIVE">Active</option>

          <option value="INACTIVE">Inactive</option>
        </select>
      </div>
    </div>
  );
};

export default UserFilters;
