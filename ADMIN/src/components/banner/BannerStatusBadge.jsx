import { CheckCircle2, Clock3, XCircle } from "lucide-react";

const BannerStatusBadge = ({ isActive, startDate, endDate }) => {
  const now = new Date();

  // ======================================
  // Inactive
  // ======================================

  if (!isActive) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 ring-1 ring-rose-200">
        <XCircle size={14} />
        Inactive
      </span>
    );
  }

  // ======================================
  // Scheduled
  // ======================================

  if (startDate && new Date(startDate) > now) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
        <Clock3 size={14} />
        Scheduled
      </span>
    );
  }

  // ======================================
  // Expired
  // ======================================

  if (endDate && new Date(endDate) < now) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
        <XCircle size={14} />
        Expired
      </span>
    );
  }

  // ======================================
  // Active
  // ======================================

  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
      <CheckCircle2 size={14} />
      Active
    </span>
  );
};

export default BannerStatusBadge;
