import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { CheckCircle2 } from "lucide-react";

import { verifyPayment } from "../../api/payment.api";

const PaymentSuccessPage = () => {
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();

  const [loading, setLoading] = useState(true);

  const [message, setMessage] = useState("Verifying payment...");

  useEffect(() => {
    const verify = async () => {
      try {
        const sessionId = searchParams.get("session_id");

        if (!sessionId) {
          navigate("/checkout");
          return;
        }

        const res = await verifyPayment({
          sessionId,
        });

        setMessage("Payment verified successfully.");

        setTimeout(() => {
          navigate("/order-confirmation", {
            state: {
              order: res.order,
            },
          });
        }, 2000);
      } catch (error) {
        console.log(error);

        navigate("/payment/cancel");
      } finally {
        setLoading(false);
      }
    };

    verify();
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded-xl bg-white p-8 text-center shadow">
        <CheckCircle2 size={80} className="mx-auto text-green-600" />

        <h1 className="mt-6 text-3xl font-bold">Payment Successful</h1>

        <p className="mt-4 text-gray-600">
          {loading ? "Verifying payment..." : message}
        </p>
      </div>
    </div>
  );
};

export default PaymentSuccessPage;
