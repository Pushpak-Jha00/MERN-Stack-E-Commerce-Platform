import { AlertTriangle, Package } from "lucide-react";

const LowStockProducts = ({ products }) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* ======================================
          Header
      ====================================== */}

      <div className="flex items-center justify-between border-b border-slate-100 p-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Low Stock Products
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Products that need immediate inventory attention.
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
          <AlertTriangle size={24} />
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
              Everything Looks Good
            </h3>

            <p className="mt-2 max-w-xs text-sm text-slate-500">
              No products are running low on stock. Your inventory is currently
              healthy.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {products.map((product, index) => (
              <div
                key={`${product._id}-${index}`}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 p-4 transition-all duration-300 hover:border-red-200 hover:bg-red-50/40"
              >
                {/* Product */}

                <div className="flex items-center gap-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-16 w-16 rounded-xl border border-slate-200 object-cover"
                  />

                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {product.name}
                    </h3>

                    {product.type === "SIZE" && (
                      <p className="mt-1 text-sm text-slate-500">
                        Size :{" "}
                        <span className="font-medium">{product.size}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Stock */}

                <div className="text-right">
                  <span className="inline-flex items-center rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-600">
                    {product.stock} Left
                  </span>

                  <p className="mt-2 text-xs text-slate-500">Restock Soon</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LowStockProducts;
