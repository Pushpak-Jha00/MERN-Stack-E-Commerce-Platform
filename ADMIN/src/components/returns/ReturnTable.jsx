import { RotateCcw } from "lucide-react";

import ReturnRow from "./ReturnRow";

const ReturnTable = ({ returns, onAction }) => {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-4 py-3 text-left">Order ID</th>

              <th className="px-4 py-3 text-left">Customer</th>

              <th className="px-4 py-3 text-left">Type</th>

              <th className="px-4 py-3 text-left">Status</th>

              <th className="px-4 py-3 text-left">Requested</th>

              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {returns.length > 0 ? (
              returns.map((order) => (
                <ReturnRow key={order._id} order={order} onAction={onAction} />
              ))
            ) : (
              <tr>
                <td colSpan={6}>
                  <div className="flex flex-col items-center justify-center py-16">
                    <RotateCcw size={50} className="text-gray-300" />

                    <h3 className="mt-4 text-lg font-semibold">
                      No Return Requests
                    </h3>

                    <p className="text-gray-500">
                      Return and replacement requests will appear here.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReturnTable;
