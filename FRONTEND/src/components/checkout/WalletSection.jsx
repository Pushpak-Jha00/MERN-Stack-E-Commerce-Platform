import { useEffect } from "react";
import {
  Wallet,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import useWalletStore from "../../store/wallet.store";
import useCheckoutStore from "../../store/checkout.store";
import useSettingStore from "../../store/setting.store";

const WalletSection = () => {
  const { wallet, fetchWallet } = useWalletStore();

  const { useWallet, setUseWallet, summary } =
    useCheckoutStore();

  const { settings } = useSettingStore();

  useEffect(() => {
    fetchWallet();
  }, [fetchWallet]);

  const walletEnabled =
    settings?.payment?.walletEnabled;

  useEffect(() => {
    if (settings && !walletEnabled && useWallet) {
      setUseWallet(false);
    }
  }, [
    settings,
    walletEnabled,
    useWallet,
    setUseWallet,
  ]);

  if (settings && !walletEnabled) {
    return null;
  }

  const balance = wallet?.balance || 0;

  const walletUsed =
    summary?.pricing?.walletUsed || 0;

  const canUseWallet = balance > 0;

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      {/* Header */}

      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100">
          <Wallet
            size={22}
            className="text-green-600"
          />
        </div>

        <div>
          <h2 className="text-xl font-bold">
            Wallet Balance
          </h2>

          <p className="text-sm text-gray-500">
            Use your wallet balance for this order.
          </p>
        </div>
      </div>

      {/* Wallet Card */}

      <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">
              Available Balance
            </p>

            <h3 className="mt-1 text-3xl font-bold text-green-600">
              ₹{balance.toFixed(2)}
            </h3>
          </div>

          <label className="flex cursor-pointer items-center gap-3">
            <span className="text-sm font-medium">
              Use Wallet
            </span>

            <input
              type="checkbox"
              checked={useWallet}
              disabled={!canUseWallet}
              onChange={(e) =>
                setUseWallet(e.target.checked)
              }
              className="h-5 w-5 accent-black"
            />
          </label>
        </div>
      </div>

      {/* Wallet Applied */}

      {useWallet && walletUsed > 0 && (
        <div className="mt-5 rounded-xl border border-green-200 bg-green-50 p-4">
          <div className="flex items-start gap-3">
            <CheckCircle2
              size={20}
              className="mt-0.5 text-green-600"
            />

            <div>
              <p className="font-semibold text-green-700">
                Wallet Applied
              </p>

              <p className="mt-1 text-sm text-green-600">
                ₹{walletUsed.toFixed(2)} will be
                deducted from your wallet.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Empty Wallet */}

      {!canUseWallet && (
        <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4">
          <div className="flex items-start gap-3">
            <AlertCircle
              size={20}
              className="mt-0.5 text-red-600"
            />

            <div>
              <p className="font-semibold text-red-700">
                Wallet Empty
              </p>

              <p className="mt-1 text-sm text-red-600">
                Your wallet balance is ₹0.00. Add money
                to your wallet to use this feature.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default WalletSection;