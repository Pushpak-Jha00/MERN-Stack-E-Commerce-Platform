import { use, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  Calendar,
  ShieldCheck,
  User,
  Pencil,
  Heart,
  ShoppingBag,
  Wallet,
} from "lucide-react";

import AvatarUpload from "../../components/profile/AvatarUpload";
import useUserStore from "../../store/user.store";
import useOrderStore from "../../store/order.store";
import useWishlistStore from "../../store/wishlist.store";
import useWalletStore from "../../store/wallet.store";

const infoCard =
  "rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg";

const statCard =
  "rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 p-5 shadow-sm";

const ProfilePage = () => {
  const { user, loading, fetchProfile } = useUserStore();
  const { orders, fetchMyOrders } = useOrderStore();
  const { wishlist } = useWishlistStore();
  const { wallet } = useWalletStore();

  useEffect(() => {
    fetchProfile();
    fetchMyOrders();
  }, [fetchProfile]);

  if (loading || !user) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />

          <p className="mt-4 text-gray-500">Loading profile...</p>
        </div>
      </div>
    );
  }

  const fullName = `${user.firstName} ${user.lastName}`;

  return (
    <section className="mx-auto max-w-7xl space-y-8 px-4 py-10">
      {/* ======================================
        Hero Section
    ====================================== */}

      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-900 to-violet-800 shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_35%)]" />

        <div className="relative p-8 lg:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col items-center gap-6 lg:flex-row">
              <AvatarUpload />

              <div className="text-center lg:text-left">
                <h1 className="text-4xl font-bold tracking-tight text-white">
                  {fullName}
                </h1>

                <p className="mt-2 text-lg text-indigo-100">{user.email}</p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur">
                    <ShieldCheck size={16} />
                    Verified Account
                  </span>

                  <span className="rounded-full border border-indigo-300/20 bg-indigo-400/10 px-4 py-2 text-sm font-medium text-indigo-100 capitalize">
                    {user.role}
                  </span>
                </div>
              </div>
            </div>

            <Link
              to="/profile/edit"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3 font-medium text-white backdrop-blur transition hover:bg-white/20"
            >
              <Pencil size={18} />
              Edit Profile
            </Link>
          </div>
        </div>
      </div>

      {/* ======================================
        Statistics
    ====================================== */}

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <div className={statCard}>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100">
            <ShoppingBag className="text-indigo-600" />
          </div>

          <p className="mt-5 text-sm text-gray-500">Total Orders</p>

          <h3 className="mt-2 text-3xl font-bold">{orders.length}</h3>
        </div>

        <div className={statCard}>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-100">
            <Heart className="text-pink-600" />
          </div>

          <p className="mt-5 text-sm text-gray-500">Wishlist Items</p>

          <h3 className="mt-2 text-3xl font-bold">{wishlist.length}</h3>
        </div>

        <div className={statCard}>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100">
            <Wallet className="text-emerald-600" />
          </div>

          <p className="mt-5 text-sm text-gray-500">Wallet Balance</p>

          <h3 className="mt-2 text-3xl font-bold text-emerald-600">
            ₹{wallet?.balance ?? 0}
          </h3>
        </div>

        <div className={statCard}>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100">
            <Calendar className="text-orange-600" />
          </div>

          <p className="mt-5 text-sm text-gray-500">Member Since</p>

          <h3 className="mt-2 text-lg font-bold">
            {new Date(user.createdAt).toLocaleDateString()}
          </h3>
        </div>
      </div>

      {/* ======================================
        Personal Information
    ====================================== */}

      <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
        <div className="mb-8">
          <h2 className="text-2xl font-bold">Personal Information</h2>

          <p className="mt-1 text-gray-500">
            Manage your personal account details.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className={infoCard}>
            <div className="flex items-center gap-4">
              <Mail className="text-indigo-600" />

              <div>
                <p className="text-sm text-gray-500">Email Address</p>

                <p className="font-semibold">{user.email}</p>
              </div>
            </div>
          </div>

          <div className={infoCard}>
            <div className="flex items-center gap-4">
              <Phone className="text-indigo-600" />

              <div>
                <p className="text-sm text-gray-500">Phone Number</p>

                <p className="font-semibold">{user.phone || "Not Added"}</p>
              </div>
            </div>
          </div>

          <div className={infoCard}>
            <div className="flex items-center gap-4">
              <User className="text-indigo-600" />

              <div>
                <p className="text-sm text-gray-500">Role</p>

                <p className="font-semibold capitalize">{user.role}</p>
              </div>
            </div>
          </div>

          <div className={infoCard}>
            <div className="flex items-center gap-4">
              <ShieldCheck className="text-green-600" />

              <div>
                <p className="text-sm text-gray-500">Account Status</p>

                <span
                  className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${
                    user.isActive
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {user.isActive ? "Active" : "Inactive"}
                </span>
              </div>
            </div>
          </div>

          {user.lastLogin && (
            <div className={`${infoCard} md:col-span-2`}>
              <div className="flex items-center gap-4">
                <Calendar className="text-indigo-600" />

                <div>
                  <p className="text-sm text-gray-500">Last Login</p>

                  <p className="font-semibold">
                    {new Date(user.lastLogin).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProfilePage;
