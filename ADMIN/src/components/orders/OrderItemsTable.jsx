const OrderItemsTable = ({ items }) => {
  if (!items?.length) {
    return (
      <div className="rounded-xl bg-white p-6 shadow">
        <h2 className="mb-5 text-xl font-bold">Ordered Items</h2>

        <div className="py-10 text-center text-gray-500">No items found.</div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl bg-white shadow">
      <div className="border-b p-6">
        <h2 className="text-xl font-bold">Ordered Items</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                Product
              </th>

              <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">
                Price
              </th>

              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">
                Quantity
              </th>

              <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">
                Subtotal
              </th>
            </tr>
          </thead>

          <tbody>
            {items.map((item, index) => (
              <tr
                key={`${item.product}-${index}`}
                className="border-t transition hover:bg-gray-50"
              >
                {/* Product */}
                <td className="px-6 py-5">
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 rounded-lg border object-cover"
                    />

                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {item.name}
                      </h3>

                      <div className="mt-2 flex flex-wrap gap-2">
                        {item.size && (
                          <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700">
                            Size: {item.size}
                          </span>
                        )}

                        {item.color && (
                          <span className="rounded-full bg-purple-100 px-2 py-1 text-xs font-medium text-purple-700">
                            Color: {item.color}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </td>

                {/* Price */}
                <td className="px-6 py-5 text-right font-medium">
                  ₹{item.price.toFixed(2)}
                </td>

                {/* Quantity */}
                <td className="px-6 py-5 text-center">
                  <span className="rounded-lg bg-gray-100 px-3 py-1 font-medium">
                    {item.quantity}
                  </span>
                </td>

                {/* Subtotal */}
                <td className="px-6 py-5 text-right text-lg font-bold text-indigo-600">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderItemsTable;
