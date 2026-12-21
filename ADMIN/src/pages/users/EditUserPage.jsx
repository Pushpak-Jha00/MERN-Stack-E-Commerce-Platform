import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import useUserStore from "../../store/user.store";

const EditUserPage = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const { selectedUser, loading, fetchUserById, editUser, clearSelectedUser } =
    useUserStore();

  useEffect(() => {
    fetchUserById(id);

    return () => {
      clearSelectedUser();
    };
  }, [id]);

  const submitHandler = async (e) => {
    e.preventDefault();

    const formData = {
      firstName: e.target.firstName.value,
      lastName: e.target.lastName.value,
      phone: e.target.phone.value,
      role: e.target.role.value,
    };

    const success = await editUser(id, formData);

    if (success) {
      navigate("/users");
    }
  };

  if (loading || !selectedUser) {
    return (
      <div className="flex h-96 items-center justify-center">Loading...</div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl rounded-xl bg-white p-6 shadow">
      <h1 className="mb-6 text-3xl font-bold">Edit User</h1>

      <form onSubmit={submitHandler} className="space-y-5">
        <div>
          <label>First Name</label>

          <input
            name="firstName"
            defaultValue={selectedUser.firstName}
            className="mt-1 w-full rounded border p-3"
          />
        </div>

        <div>
          <label>Last Name</label>

          <input
            name="lastName"
            defaultValue={selectedUser.lastName}
            className="mt-1 w-full rounded border p-3"
          />
        </div>

        <div>
          <label>Email</label>

          <input
            value={selectedUser.email}
            disabled
            className="mt-1 w-full rounded bg-gray-100 p-3"
          />
        </div>

        <div>
          <label>Phone</label>

          <input
            name="phone"
            defaultValue={selectedUser.phone}
            className="mt-1 w-full rounded border p-3"
          />
        </div>

        <div>
          <label>Role</label>

          <select
            name="role"
            defaultValue={selectedUser.role}
            className="mt-1 w-full rounded border p-3"
          >
            <option value="CUSTOMER">CUSTOMER</option>

            <option value="SUPER_ADMIN">SUPER_ADMIN</option>
          </select>
        </div>

        <button
          disabled={loading}
          className="rounded-lg bg-indigo-600 px-6 py-3 text-white"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default EditUserPage;
