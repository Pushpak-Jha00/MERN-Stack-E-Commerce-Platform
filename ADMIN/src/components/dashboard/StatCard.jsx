import { TrendingUp } from "lucide-react";

const StatCard = ({
  title,
  value,
  icon: Icon,
  color = "from-indigo-600 to-violet-600",
}) => {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Background Decoration */}

      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-slate-100 opacity-50 transition-transform duration-500 group-hover:scale-125" />

      <div className="relative flex items-start justify-between">
        {/* Content */}

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            {title}
          </p>

          <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">
            {value}
          </h2>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
            <TrendingUp size={14} />
            Performance Updated
          </div>
        </div>

        {/* Icon */}

        <div
          className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${color} text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
        >
          <Icon size={30} strokeWidth={2.2} />
        </div>
      </div>
    </div>
  );
};

export default StatCard;
