import {
  DollarSign,
  Users,
  Package,
  ShoppingCart,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react";

import StatCard from "./StatCard";

const StatsGrid = ({ stats }) => {
  if (!stats) return null;

  // ======================================
  // Statistics Data
  // ======================================

  const cards = [
    {
      title: "Total Revenue",
      value: `₹${stats.totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: "from-emerald-500 to-green-600",
    },
    {
      title: "Total Users",
      value: stats.totalUsers.toLocaleString(),
      icon: Users,
      color: "from-blue-500 to-indigo-600",
    },
    {
      title: "Products",
      value: stats.totalProducts.toLocaleString(),
      icon: Package,
      color: "from-violet-500 to-purple-600",
    },
    {
      title: "Orders",
      value: stats.totalOrders.toLocaleString(),
      icon: ShoppingCart,
      color: "from-orange-500 to-amber-600",
    },
    {
      title: "Delivered",
      value: stats.deliveredOrders.toLocaleString(),
      icon: CheckCircle,
      color: "from-emerald-500 to-teal-600",
    },
    {
      title: "Pending",
      value: stats.pendingOrders.toLocaleString(),
      icon: Clock,
      color: "from-yellow-400 to-orange-500",
    },
    {
      title: "Cancelled",
      value: stats.cancelledOrders.toLocaleString(),
      icon: XCircle,
      color: "from-rose-500 to-red-600",
    },
  ];

  return (
    <section className="space-y-6">
      {/* ======================================
          Section Header
      ====================================== */}

      <div>
        <h2 className="text-2xl font-bold text-slate-900">Business Overview</h2>

        <p className="mt-1 text-sm text-slate-500">
          Monitor your store's key performance metrics and business growth at a
          glance.
        </p>
      </div>

      {/* ======================================
          Statistics Cards
      ====================================== */}

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-7">
        {cards.map((card) => (
          <StatCard
            key={card.title}
            title={card.title}
            value={card.value}
            icon={card.icon}
            color={card.color}
          />
        ))}
      </div>
    </section>
  );
};

export default StatsGrid;
