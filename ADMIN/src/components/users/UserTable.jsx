import UserRow from "./UserRow";

const UserTable = ({ users, onToggleStatus, onDelete }) => {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-4 py-3">Avatar</th>

              <th className="px-4 py-3 text-left">User</th>

              <th className="px-4 py-3 text-left">Phone</th>

              <th className="px-4 py-3 text-left">Role</th>

              <th className="px-4 py-3 text-left">Status</th>

              <th className="px-4 py-3 text-left">Last Login</th>

              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <UserRow
                key={user._id}
                user={user}
                onToggleStatus={onToggleStatus}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>

        {users.length === 0 && (
          <div className="p-10 text-center text-gray-500">No users found.</div>
        )}
      </div>
    </div>
  );
};

export default UserTable;
