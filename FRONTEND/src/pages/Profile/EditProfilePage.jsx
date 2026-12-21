import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Phone, Save, ArrowLeft, Pencil } from "lucide-react";

import useUserStore from "../../store/user.store";

const inputClass =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 pl-12 outline-none transition focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100";

const EditProfilePage = () => {
  const { user, loading, fetchProfile, updateUserProfile } = useUserStore();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
  });

  useEffect(() => {
    if (!user) {
      fetchProfile();
    }
  }, []);

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        phone: user.phone || "",
      });
    }
  }, [user]);

  const handleChange = ({ target }) => {
    setFormData((prev) => ({
      ...prev,
      [target.name]: target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await updateUserProfile(formData);
    console.log("success->> ", success);
    

    if (success) {
      navigate("/profile");
    }
  };

  if (!user) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />

          <p className="mt-4 text-gray-500">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl">
        {/* Header */}

        <div className="bg-gradient-to-r from-slate-900 via-indigo-900 to-violet-800 px-8 py-8 text-white">
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
              <Pencil size={28} />
            </div>

            <div>
              <h1 className="text-3xl font-bold">Edit Profile</h1>

              <p className="mt-1 text-indigo-100">
                Update your personal information.
              </p>
            </div>
          </div>
        </div>

        {/* Form */}

        <form onSubmit={handleSubmit} className="space-y-8 p-8">
          <div className="grid gap-6 md:grid-cols-2">
            {/* First Name */}

            <div>
              <label className="mb-2 block font-medium">First Name</label>

              <div className="relative">
                <User
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Last Name */}

            <div>
              <label className="mb-2 block font-medium">Last Name</label>

              <div className="relative">
                <User
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Email */}

            <div className="md:col-span-2">
              <label className="mb-2 block font-medium">Email Address</label>

              <div className="relative">
                <Mail
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  value={user.email}
                  disabled
                  className={`${inputClass} cursor-not-allowed bg-gray-100 text-gray-500`}
                />
              </div>
            </div>

            {/* Phone */}

            <div className="md:col-span-2">
              <label className="mb-2 block font-medium">Phone Number</label>

              <div className="relative">
                <Phone
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Enter phone number"
                />
              </div>
            </div>
          </div>

          {/* Buttons */}

          <div className="flex flex-col-reverse gap-4 sm:flex-row sm:justify-end">
            <Link
              to="/profile"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 px-6 py-3 font-medium transition hover:bg-gray-100"
            >
              <ArrowLeft size={18} />
              Cancel
            </Link>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Save size={18} />

              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default EditProfilePage;
