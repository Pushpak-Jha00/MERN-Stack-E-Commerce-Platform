import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

import { ArrowLeft, Pencil } from "lucide-react";

import useUserStore from "../../store/user.store";

import UserAvatar from "../../components/users/UserAvatar";
import UserStatusBadge from "../../components/users/UserStatusBadge";

const UserDetailsPage = () => {
  const { id } = useParams();

  const { selectedUser, loading, fetchUserById, clearSelectedUser } =
    useUserStore();

  useEffect(() => {
    fetchUserById(id);

    return () => clearSelectedUser();
  }, [id]);

  if (loading || !selectedUser) {
    return (
      <div className="flex h-96 items-center justify-center">Loading...</div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <Link to="/users" className="flex items-center gap-2 text-indigo-600">
          <ArrowLeft size={18} />
          Back
        </Link>

        <Link
          to={`/users/${selectedUser._id}/edit`}
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-white"
        >
          <Pencil size={18} />
          Edit
        </Link>
      </div>

      <div className="rounded-xl bg-white p-8 shadow">
        <div className="flex items-center gap-6">
          <UserAvatar user={selectedUser} />

          <div>
            <h1 className="text-3xl font-bold">
              {selectedUser.firstName} {selectedUser.lastName}
            </h1>

            <p className="text-gray-500">{selectedUser.email}</p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div>
            <p className="font-semibold">Phone</p>

            <p>{selectedUser.phone}</p>
          </div>

          <div>
            <p className="font-semibold">Role</p>

            <p>{selectedUser.role}</p>
          </div>

          <div>
            <p className="font-semibold">Status</p>

            <UserStatusBadge isActive={selectedUser.isActive} />
          </div>

          <div>
            <p className="font-semibold">Last Login</p>

            <p>
              {selectedUser.lastLogin
                ? new Date(selectedUser.lastLogin).toLocaleString()
                : "Never"}
            </p>
          </div>

          <div>
            <p className="font-semibold">Joined</p>

            <p>{new Date(selectedUser.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetailsPage;
