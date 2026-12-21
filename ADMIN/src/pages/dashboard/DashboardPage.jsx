import { useEffect } from "react";
import { CalendarDays, Sparkles } from "lucide-react";

import useDashboardStore from "../../store/dashboard.store";

import StatsGrid from "../../components/dashboard/StatsGrid";
import SalesChart from "../../components/dashboard/SalesChart";
import TopProducts from "../../components/dashboard/TopProducts";
import RecentOrders from "../../components/dashboard/RecentOrders";
import LowStockProducts from "../../components/dashboard/LowStockProducts";

const DashboardPage = () => {
  const {
    stats,
    monthlySales,
    topProducts,
    recentOrders,
    lowStockProducts,
    loading,
    fetchDashboard,
  } = useDashboardStore();

  // ======================================
  // Fetch Dashboard Data
  // ======================================

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  // ======================================
  // Loading State
  // ======================================

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-8 p-6 lg:p-8">
      {/* ======================================
          Dashboard Header
      ====================================== */}

      <div className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 p-8 text-white shadow-xl lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 backdrop-blur">
            <Sparkles size={16} />

            <span className="text-sm font-medium">
              Welcome to Velora Studio
            </span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight">Dashboard</h1>

          <p className="mt-3 max-w-2xl text-indigo-100">
            Monitor sales, manage inventory, track customer activity, and gain
            valuable business insights from one centralized dashboard.
          </p>
        </div>

        <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">
          <div className="flex items-center gap-3">
            <CalendarDays size={22} />

            <div>
              <p className="text-sm text-indigo-100">Today's Date</p>

              <p className="font-semibold">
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
      </div>

      {/* ======================================
          Statistics
      ====================================== */}

      <StatsGrid stats={stats} />

      {/* ======================================
          Sales Analytics
      ====================================== */}

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-900">Sales Analytics</h2>

          <p className="mt-1 text-sm text-slate-500">
            Monthly revenue and order performance overview.
          </p>
        </div>

        <SalesChart data={monthlySales} />
      </section>

      {/* ======================================
          Product Insights
      ====================================== */}

      <div className="grid gap-6 xl:grid-cols-2">
        <TopProducts products={topProducts} />

        <LowStockProducts products={lowStockProducts} />
      </div>

      {/* ======================================
          Recent Orders
      ====================================== */}

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-900">Recent Orders</h2>

          <p className="mt-1 text-sm text-slate-500">
            Latest customer orders placed in your store.
          </p>
        </div>

        <RecentOrders orders={recentOrders} />
      </section>
    </div>
  );
};

export default DashboardPage;
