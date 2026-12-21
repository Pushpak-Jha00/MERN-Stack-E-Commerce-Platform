import { CalendarDays, LogOut, ShieldCheck } from "lucide-react";

import useAuthStore from "../../store/auth.store";

const Header = () => {
  const { user, logout } = useAuthStore();

  return (
    <header className="mb-8 flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:flex-row lg:items-center lg:justify-between">
      {/* ======================================
          Left Section
      ====================================== */}

      <div className="flex items-center gap-5">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-600 text-white shadow-lg">
          <ShieldCheck size={30} />
        </div>

        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Welcome back, {user?.firstName} 👋
          </h1>

          <p className="mt-2 text-slate-500">
            Manage your products, orders, customers, and business insights from
            one centralized dashboard.
          </p>
        </div>
      </div>

      {/* ======================================
          Right Section
      ====================================== */}

      <div className="flex items-center gap-4">
        {/* Date */}

        <div className="hidden rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3 lg:block">
          <div className="flex items-center gap-3">
            <CalendarDays size={20} className="text-indigo-600" />

            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Today
              </p>

              <p className="text-sm font-semibold text-slate-800">
                {new Date().toLocaleDateString("en-IN", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>
        </div>

        {/* Admin Profile */}

        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-lg font-bold text-white">
            {user?.firstName?.charAt(0)}
          </div>

          <div className="hidden sm:block">
            <h3 className="text-sm font-semibold text-slate-900">
              {user?.firstName} {user?.lastName}
            </h3>

            <p className="text-xs text-slate-500">Super Administrator</p>
          </div>
        </div>

        {/* Logout Button */}

        <button
          onClick={logout}
          className="group flex items-center gap-2 rounded-2xl bg-gradient-to-r from-red-500 to-rose-600 px-5 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
        >
          <LogOut
            size={18}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
