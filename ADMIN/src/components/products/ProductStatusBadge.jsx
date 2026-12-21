import { CheckCircle2, XCircle } from "lucide-react";

const ProductStatusBadge = ({ isActive }) => {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
        isActive
          ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
          : "bg-rose-50 text-rose-700 ring-1 ring-rose-200"
      }`}
    >
      {isActive ? (
        <>
          <CheckCircle2 size={14} />
          Active
        </>
      ) : (
        <>
          <XCircle size={14} />
          Inactive
        </>
      )}
    </span>
  );
};

export default ProductStatusBadge;
