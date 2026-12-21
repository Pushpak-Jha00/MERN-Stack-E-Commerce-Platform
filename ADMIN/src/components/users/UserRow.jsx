import { Link } from "react-router-dom";
import { Eye, Pencil, Power, Trash2 } from "lucide-react";

import UserAvatar from "./UserAvatar";
import UserStatusBadge from "./UserStatusBadge";

const UserRow = ({ user, onToggleStatus, onDelete }) => {
  return (
    <tr className="border-b hover:bg-gray-50">
      <td className="px-4 py-3">
        <UserAvatar user={user} />
      </td>

      <td className="px-4 py-3">
        <div className="font-medium">
          {user.firstName} {user.lastName}
        </div>

        <div className="text-sm text-gray-500">{user.email}</div>
      </td>

      <td className="px-4 py-3">{user.phone}</td>

      <td className="px-4 py-3">{user.role}</td>

      <td className="px-4 py-3">
        <UserStatusBadge isActive={user.isActive} />
      </td>

      <td className="px-4 py-3">
        {user.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : "-"}
      </td>

      <td className="px-4 py-3">
        <div className="flex gap-2">
          <Link
            to={`/users/${user._id}`}
            className="rounded bg-slate-600 p-2 text-white"
          >
            <Eye size={18} />
          </Link>

          <Link
            to={`/users/${user._id}/edit`}
            className="rounded bg-blue-600 p-2 text-white"
          >
            <Pencil size={18} />
          </Link>

          <button
            onClick={() => onToggleStatus(user._id)}
            className="rounded bg-yellow-500 p-2 text-white"
          >
            <Power size={18} />
          </button>

          <button
            onClick={() => onDelete(user._id)}
            className="rounded bg-red-600 p-2 text-white"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </td>
    </tr>
  );
};

export default UserRow;
