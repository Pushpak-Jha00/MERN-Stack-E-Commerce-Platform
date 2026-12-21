import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import CouponForm from "../../components/coupons/CouponForm";
import useCouponStore from "../../store/coupon.store";

const EditCouponPage = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const { loading, selectedCoupon, fetchCouponById, editCoupon } =
    useCouponStore();

  useEffect(() => {
    fetchCouponById(id);
  }, [id]);

  const submitHandler = async (data) => {
    const success = await editCoupon(id, data);

    if (success) {
      navigate("/coupons");
    }
  };

  if (loading || !selectedCoupon) {
    return <div className="py-20 text-center">Loading...</div>;
  }

  return (
    <div className="max-w-5xl">
      <h1 className="mb-6 text-3xl font-bold">Edit Coupon</h1>

      <CouponForm
        initialData={selectedCoupon}
        loading={loading}
        onSubmit={submitHandler}
      />
    </div>
  );
};

export default EditCouponPage;
