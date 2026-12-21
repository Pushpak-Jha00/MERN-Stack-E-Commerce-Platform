import { Search } from "lucide-react";

const ReturnFilters = ({
  search,
  status,
  type,
  onSearchChange,
  onStatusChange,
  onTypeChange,
}) => {
  return (
    <div className="rounded-xl bg-white p-5 shadow">
      <div className="grid gap-4 md:grid-cols-3">
        {/* Search */}
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-3.5 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search by Order ID or Customer..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full rounded-lg border py-3 pl-10 pr-3"
          />
        </div>

        {/* Type */}
        <select
          value={type}
          onChange={(e) => onTypeChange(e.target.value)}
          className="rounded-lg border p-3"
        >
          <option value="">All Types</option>
          <option value="RETURN">Return</option>
          <option value="REPLACEMENT">Replacement</option>
        </select>

        {/* Status */}
        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          className="rounded-lg border p-3"
        >
          <option value="">All Status</option>

          {/* Return */}
          <option value="RETURN_REQUESTED">Return Requested</option>
          <option value="RETURN_APPROVED">Return Approved</option>
          <option value="RETURN_COMPLETED">Return Completed</option>
          <option value="RETURN_REJECTED">Return Rejected</option>

          {/* Replacement */}
          <option value="REPLACEMENT_REQUESTED">
            Replacement Requested
          </option>
          <option value="REPLACEMENT_APPROVED">
            Replacement Approved
          </option>
          <option value="REPLACEMENT_SHIPPED">
            Replacement Shipped
          </option>
          <option value="REPLACEMENT_DELIVERED">
            Replacement Delivered
          </option>
          <option value="REPLACEMENT_REJECTED">
            Replacement Rejected
          </option>
        </select>
      </div>
    </div>
  );
};

export default ReturnFilters;