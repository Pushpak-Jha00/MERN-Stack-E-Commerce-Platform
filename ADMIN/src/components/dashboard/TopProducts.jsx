import { Trophy, Package } from "lucide-react";

const TopProducts = ({ products }) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* ======================================
          Header
      ====================================== */}

      <div className="flex items-center justify-between border-b border-slate-100 p-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Top Selling Products
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Best-performing products based on sales and revenue.
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
          <Trophy size={24} />
        </div>
      </div>

      {/* ======================================
          Content
      ====================================== */}

      <div className="p-6">
        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 py-14 text-center">
            <Package size={48} className="mb-4 text-slate-300" />

            <h3 className="text-lg font-semibold text-slate-800">
              No Products Found
            </h3>

            <p className="mt-2 max-w-xs text-sm text-slate-500">
              Top-selling products will appear here once customers start placing
              orders.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {products.map((product, index) => (
              <div
                key={product._id}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 p-4 transition-all duration-300 hover:border-amber-200 hover:bg-amber-50/40"
              >
                {/* Left Section */}

                <div className="flex items-center gap-4">
                  {/* Rank */}

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 font-bold text-amber-700">
                    #{index + 1}
                  </div>

                  {/* Product Image */}

                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-16 w-16 rounded-xl border border-slate-200 object-cover"
                  />

                  {/* Product Info */}

                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {product.name}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Sold{" "}
                      <span className="font-semibold text-slate-700">
                        {product.totalSold}
                      </span>{" "}
                      units
                    </p>
                  </div>
                </div>

                {/* Revenue */}

                <div className="text-right">
                  <h4 className="text-lg font-bold text-emerald-600">
                    ₹{product.revenue.toLocaleString()}
                  </h4>

                  <p className="mt-1 text-xs text-slate-500">Total Revenue</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TopProducts;
