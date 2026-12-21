import { Link } from "react-router-dom";
import {
  Pencil,
  Power,
  Trash2,
} from "lucide-react";

import CouponStatusBadge from "./CouponStatusBadge";

const CouponRow = ({
  coupon,
  onToggleStatus,
  onDelete,
}) => {
  return (
    <tr className="border-b hover:bg-gray-50">

      <td className="px-4 py-3 font-semibold">
        {coupon.code}
      </td>

      <td className="px-4 py-3">
        {coupon.discountType}
      </td>

      <td className="px-4 py-3">
        {coupon.discountType === "PERCENTAGE"
          ? `${coupon.discountValue}%`
          : `₹${coupon.discountValue}`}
      </td>

      <td className="px-4 py-3">
        ₹{coupon.minimumOrderAmount}
      </td>

      <td className="px-4 py-3">
        {coupon.usedCount} / {coupon.usageLimit}
      </td>

      <td className="px-4 py-3">
        {new Date(
          coupon.expiryDate
        ).toLocaleDateString()}
      </td>

      <td className="px-4 py-3">
        <CouponStatusBadge
          isActive={coupon.isActive}
        />
      </td>

      <td className="px-4 py-3">
        <div className="flex gap-2">

          <Link
            to={`/coupons/${coupon._id}/edit`}
            className="rounded bg-blue-600 p-2 text-white"
          >
            <Pencil size={18} />
          </Link>

          <button
            onClick={() =>
              onToggleStatus(coupon._id)
            }
            className="rounded bg-yellow-500 p-2 text-white"
          >
            <Power size={18} />
          </button>

          <button
            onClick={() =>
              onDelete(coupon._id)
            }
            className="rounded bg-red-600 p-2 text-white"
          >
            <Trash2 size={18} />
          </button>

        </div>
      </td>

    </tr>
  );
};

export default CouponRow;