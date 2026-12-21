import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

const TransactionCard = ({ transaction }) => {
  const isCredit = transaction.type === "CREDIT";

  return (
    <div className="flex items-center justify-between rounded-lg border p-4">
      <div className="flex items-center gap-4">
        <div
          className={`rounded-full p-3 ${
            isCredit ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
          }`}
        >
          {isCredit ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
        </div>

        <div>
          <h3 className="font-semibold">{transaction.description}</h3>

          {transaction.order && (
            <p className="text-xs text-gray-500">
              Order ID: {transaction.order}
            </p>
          )}

          <p className="text-sm text-gray-500">
            {new Date(transaction.createdAt).toLocaleString()}
          </p>
        </div>
      </div>

      <div
        className={`font-bold ${isCredit ? "text-green-600" : "text-red-600"}`}
      >
        {isCredit ? "+" : "-"}₹{transaction.amount.toFixed(2)}
      </div>
    </div>
  );
};

export default TransactionCard;
