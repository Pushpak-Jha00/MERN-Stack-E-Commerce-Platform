import { useEffect } from "react";

import useWalletStore from "../../store/wallet.store";

import WalletBalanceCard from "../../components/wallet/WalletBalanceCard";
import TransactionHistory from "../../components/wallet/TransactionHistory";

const WalletPage = () => {
  const { wallet, transactions, loading, fetchWallet, fetchTransactions } =
    useWalletStore();

  useEffect(() => {
    fetchWallet();
    fetchTransactions();
  }, []);

  if (loading && !wallet) {
    return <div className="py-20 text-center">Loading wallet...</div>;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-8">
      <WalletBalanceCard wallet={wallet} />

      <TransactionHistory transactions={transactions} />

      <p className="text-gray-500">
        {transactions.length} Transaction
        {transactions.length !== 1 && "s"}
      </p>
    </div>
  );
};

export default WalletPage;
