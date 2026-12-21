import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import { TrendingUp } from "lucide-react";

const SalesChart = ({ data }) => {
  const totalRevenue = data.reduce((total, item) => total + item.revenue, 0);

  return (
    <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* ======================================
          Header
      ====================================== */}

      <div className="flex items-center justify-between border-b border-slate-100 p-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Sales Analytics</h2>

          <p className="mt-1 text-sm text-slate-500">
            Monitor your monthly revenue performance and business growth.
          </p>
        </div>

        <div className="rounded-2xl bg-emerald-50 p-4">
          <TrendingUp size={26} className="text-emerald-600" />
        </div>
      </div>

      {/* ======================================
          Revenue Summary
      ====================================== */}

      <div className="flex items-center justify-between px-6 pt-6">
        <div>
          <p className="text-sm text-slate-500">Total Revenue</p>

          <h3 className="mt-1 text-3xl font-bold text-slate-900">
            ₹{totalRevenue.toLocaleString()}
          </h3>
        </div>

        <div className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
          Monthly Overview
        </div>
      </div>

      {/* ======================================
          Chart
      ====================================== */}

      <div className="h-96 p-6">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{
              top: 10,
              right: 20,
              left: 10,
              bottom: 5,
            }}
          >
            <CartesianGrid
              stroke="#E2E8F0"
              strokeDasharray="5 5"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              tick={{
                fill: "#64748B",
                fontSize: 12,
              }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{
                fill: "#64748B",
                fontSize: 12,
              }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              contentStyle={{
                borderRadius: "14px",
                border: "none",
                boxShadow: "0 12px 35px rgba(15,23,42,0.12)",
              }}
            />

            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#6366F1"
              strokeWidth={4}
              dot={{
                r: 5,
                fill: "#6366F1",
                strokeWidth: 2,
                stroke: "#fff",
              }}
              activeDot={{
                r: 8,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SalesChart;
