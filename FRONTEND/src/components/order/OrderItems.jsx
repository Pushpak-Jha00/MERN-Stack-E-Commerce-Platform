import { Link } from "react-router-dom";
import {
  ShoppingBag,
  BadgeIndianRupee,
  Package,
  Palette,
  Ruler,
  ArrowUpRight,
  ShoppingCart,
} from "lucide-react";

const OrderItems = ({ order }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
      {/* Header */}

      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-indigo-100 p-3">
            <ShoppingBag size={26} className="text-indigo-600" />
          </div>

          <div>
            <h2 className="text-2xl font-bold">Order Items</h2>

            <p className="mt-1 text-sm text-gray-500">
              {order.orderItems.length} Item
              {order.orderItems.length > 1 ? "s" : ""}
            </p>
          </div>
        </div>

        <div className="hidden rounded-xl bg-gray-100 px-5 py-3 lg:block">
          <span className="text-sm text-gray-500">Total Items</span>

          <p className="text-xl font-bold">
            {order.orderItems.reduce((total, item) => total + item.quantity, 0)}
          </p>
        </div>
      </div>

      {/* Products */}

      <div className="space-y-6">
        {order.orderItems.map((item, index) => (
          <div
            key={`${item.product}-${item.size}-${item.color}-${index}`}
            className="rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
          >
            <div className="flex flex-col gap-6 lg:flex-row">
              {/* Product Image */}

              <div className="relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-32 w-32 rounded-2xl border object-cover"
                />

                <span className="absolute right-2 top-2 rounded-full bg-black px-2 py-1 text-xs font-semibold text-white">
                  ×{item.quantity}
                </span>
              </div>

              {/* Product Details */}

              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <Link
                    to={`/products/${item.product}`}
                    className="group inline-flex items-center gap-2 text-xl font-bold transition hover:text-indigo-600"
                  >
                    {item.name}

                    <ArrowUpRight
                      size={18}
                      className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </Link>

                  <div className="mt-5 flex flex-wrap gap-3">
                    {item.size && (
                      <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
                        <Ruler size={16} />
                        Size : {item.size}
                      </span>
                    )}

                    {item.color && (
                      <span className="inline-flex items-center gap-2 rounded-full bg-pink-100 px-4 py-2 text-sm font-semibold text-pink-700">
                        <Palette size={16} />
                        {item.color}
                      </span>
                    )}

                    <span className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700">
                      <Package size={16} />
                      Qty {item.quantity}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-8 text-sm text-gray-500">
                  <div>
                    <p>Unit Price</p>

                    <p className="mt-1 text-lg font-bold text-black">
                      ₹{item.price.toFixed(2)}
                    </p>
                  </div>

                  <div>
                    <p>Quantity</p>

                    <p className="mt-1 text-lg font-bold text-black">
                      {item.quantity}
                    </p>
                  </div>
                </div>
              </div>

              {/* Price Card */}

              <div className="w-full rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 p-6 lg:w-72">
                <div className="flex items-center gap-2 text-indigo-600">
                  <ShoppingCart size={18} />

                  <span className="font-semibold">Item Summary</span>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Price</span>

                    <span className="font-semibold">
                      ₹{item.price.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Quantity</span>

                    <span className="font-semibold">{item.quantity}</span>
                  </div>

                  <hr />

                  <div className="flex justify-between">
                    <span className="flex items-center gap-2 text-lg font-bold">
                      <BadgeIndianRupee size={18} />
                      Total
                    </span>

                    <span className="text-2xl font-extrabold text-indigo-600">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderItems;
