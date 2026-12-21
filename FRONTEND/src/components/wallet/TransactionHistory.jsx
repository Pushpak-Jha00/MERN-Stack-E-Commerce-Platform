import TransactionCard from "./TransactionCard.jsx";

const TransactionHistory = ({ transactions }) => {
  return (
    <div className="rounded-xl border bg-white p-6">
      <h2 className="mb-6 text-2xl font-bold">
        Transaction History
      </h2>

      {transactions.length === 0 ? (
        <div className="py-10 text-center text-gray-500">
          No wallet transactions found.
        </div>
      ) : (
        <div className="space-y-4">
          {transactions.map((transaction) => (
            <TransactionCard
              key={transaction._id}
              transaction={transaction}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TransactionHistory;