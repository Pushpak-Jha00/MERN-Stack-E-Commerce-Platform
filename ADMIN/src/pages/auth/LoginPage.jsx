import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, ShieldCheck, LockKeyhole, Mail } from "lucide-react";
import { useForm } from "react-hook-form";

import useAuthStore from "../../store/auth.store";

const LoginPage = () => {
  const navigate = useNavigate();

  const { login, loading } = useAuthStore();

  const [showPassword, setShowPassword] = useState(false);

  const { register, handleSubmit } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // ======================================
  // Submit Login
  // ======================================

  const onSubmit = async (values) => {
    const res = await login(values);

    if (res.success) {
      navigate("/dashboard", { replace: true });
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50 to-violet-100 px-6">
      {/* Background Blur */}

      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-indigo-300/30 blur-3xl" />

      <div className="absolute -right-40 -bottom-40 h-96 w-96 rounded-full bg-violet-300/30 blur-3xl" />

      {/* Login Card */}

      <div className="relative w-full max-w-md rounded-3xl border border-white/60 bg-white/90 p-10 shadow-2xl backdrop-blur-xl">
        {/* Logo */}

        <div className="mb-10 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-600 text-white shadow-xl">
            <ShieldCheck size={38} />
          </div>

          <h1 className="mt-6 text-3xl font-bold text-slate-900">
            Velora Studio
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Fashion Store Admin Dashboard
          </p>
        </div>

        {/* Form */}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Email */}

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Email Address
            </label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="email"
                {...register("email")}
                placeholder="admin@velorastudio.com"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 outline-none transition-all duration-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
              />
            </div>
          </div>

          {/* Password */}

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Password
            </label>

            <div className="relative">
              <LockKeyhole
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type={showPassword ? "text" : "password"}
                {...register("password")}
                placeholder="••••••••••"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-12 outline-none transition-all duration-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-indigo-600"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Login Button */}

          <button
            disabled={loading}
            className="group flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 py-3.5 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Signing In..." : "Access Dashboard"}
          </button>
        </form>

        {/* Footer */}

        <div className="mt-10 border-t border-slate-200 pt-6 text-center">
          <p className="text-sm text-slate-500">
            Secure authentication powered by{" "}
            <span className="font-semibold text-slate-700">Velora Studio</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
