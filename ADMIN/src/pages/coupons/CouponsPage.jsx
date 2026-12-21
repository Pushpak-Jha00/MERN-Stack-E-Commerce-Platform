import { useEffect } from "react";
import { Link } from "react-router-dom";

import useCouponStore from "../../store/coupon.store";

import CouponTable from "../../components/coupons/CouponTable";

const CouponsPage = () => {
  const { coupons, loading, fetchCoupons, toggleStatus, removeCoupon } =
    useCouponStore();

  useEffect(() => {
    fetchCoupons();
  }, []);

  if (loading) {
    return <div className="py-20 text-center">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Coupons</h1>

          <p className="text-gray-500">Manage discount coupons</p>
        </div>

        <Link
          to="/coupons/create"
          className="rounded-lg bg-indigo-600 px-5 py-3 text-white"
        >
          Create Coupon
        </Link>
      </div>

      <CouponTable
        coupons={coupons}
        onToggleStatus={toggleStatus}
        onDelete={removeCoupon}
      />
    </div>
  );
};

export default CouponsPage;
