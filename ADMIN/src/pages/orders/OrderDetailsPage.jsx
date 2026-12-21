import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import useOrderStore from "../../store/order.store";

import OrderCustomerCard from "../../components/orders/OrderCustomerCard";
import OrderShippingCard from "../../components/orders/OrderShippingCard";
import OrderPaymentCard from "../../components/orders/OrderPaymentCard";
import OrderSummaryCard from "../../components/orders/OrderSummaryCard";
import OrderItemsTable from "../../components/orders/OrderItemsTable";
import OrderTimeline from "../../components/orders/OrderTimeline";
import OrderActions from "../../components/orders/OrderActions";
import OrderStatusBadge from "../../components/orders/OrderStatusBadge";

const OrderDetailsPage = () => {
  const { id } = useParams();

  const { loading, selectedOrder, fetchOrderById } = useOrderStore();

  useEffect(() => {
    fetchOrderById(id);
  }, [id]);

  if (loading || !selectedOrder) {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />

          <p className="text-gray-500">Loading order details...</p>
        </div>
      </div>
    );
  }

  return (
    <section className="space-y-6">
      {/* Header */}

      <div className="flex flex-col gap-4 rounded-xl bg-white p-6 shadow md:flex-row md:items-center md:justify-between">
        <div>
          <Link
            to="/orders"
            className="mb-3 inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700"
          >
            <ArrowLeft size={18} />
            Back to Orders
          </Link>

          <h1 className="text-3xl font-bold">Order Details</h1>

          <p className="mt-2 break-all font-mono text-sm text-gray-500">
            {selectedOrder._id}
          </p>
        </div>

        <OrderStatusBadge status={selectedOrder.orderStatus} />
      </div>

      {/* Information */}

      <div className="grid gap-6 xl:grid-cols-2">
        <OrderCustomerCard user={selectedOrder.user} />

        <OrderShippingCard address={selectedOrder.shippingAddress} />

        <OrderPaymentCard order={selectedOrder} />

        <OrderSummaryCard order={selectedOrder} />
      </div>

      {/* Ordered Products */}

      <OrderItemsTable items={selectedOrder.orderItems} />

      {/* Timeline */}

      <OrderTimeline history={selectedOrder.statusHistory} />

      {/* Admin Actions */}

      {[
        "PLACED",
        "CONFIRMED",
        "PACKED",
        "SHIPPED",
        "OUT_FOR_DELIVERY",
      ].includes(selectedOrder.orderStatus) && (
        <OrderActions order={selectedOrder} />
      )}
    </section>
  );
};

export default OrderDetailsPage;
