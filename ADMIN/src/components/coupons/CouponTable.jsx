import CouponRow from "./CouponRow";

const CouponTable = ({ coupons, onToggleStatus, onDelete }) => {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-4 py-3 text-left">Code</th>

              <th className="px-4 py-3 text-left">Type</th>

              <th className="px-4 py-3 text-left">Discount</th>

              <th className="px-4 py-3 text-left">Minimum Order</th>

              <th className="px-4 py-3 text-left">Usage</th>

              <th className="px-4 py-3 text-left">Expiry</th>

              <th className="px-4 py-3 text-left">Status</th>

              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {coupons.map((coupon) => (
              <CouponRow
                key={coupon._id}
                coupon={coupon}
                onToggleStatus={onToggleStatus}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>

        {!coupons.length && (
          <div className="p-10 text-center">No coupons found.</div>
        )}
      </div>
    </div>
  );
};

export default CouponTable;
