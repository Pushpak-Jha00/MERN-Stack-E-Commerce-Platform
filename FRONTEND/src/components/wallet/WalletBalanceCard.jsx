import { Wallet } from "lucide-react";

const WalletBalanceCard = ({ wallet }) => {
  return (
    <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 p-8 text-white shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm opacity-90">Wallet Balance</p>

          <h2 className="mt-2 text-4xl font-bold">
            ₹{wallet?.balance?.toFixed(2) || "0.00"}
          </h2>
        </div>

        <Wallet size={50} />
      </div>
    </div>
  );
};

export default WalletBalanceCard;
