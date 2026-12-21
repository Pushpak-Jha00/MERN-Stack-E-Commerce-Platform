import { useNavigate } from "react-router-dom";

import CouponForm from "../../components/coupons/CouponForm";
import useCouponStore from "../../store/coupon.store";

const CreateCouponPage = () => {
  const navigate = useNavigate();

  const { loading, addCoupon } = useCouponStore();

  const submitHandler = async (data) => {
    const success = await addCoupon(data);

    if (success) {
      navigate("/coupons");
    }
  };

  return (
    <div className="max-w-5xl">
      <h1 className="mb-6 text-3xl font-bold">Create Coupon</h1>

      <CouponForm loading={loading} onSubmit={submitHandler} />
    </div>
  );
};

export default CreateCouponPage;
