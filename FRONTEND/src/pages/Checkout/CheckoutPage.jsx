import { useEffect } from "react";

import useAddressStore from "../../store/address.store";
import useCheckoutStore from "../../store/checkout.store";
import useSettingStore from "../../store/setting.store";

import CheckoutAddress from "../../components/checkout/CheckoutAddress";
import CouponSection from "../../components/checkout/CouponSection";
import WalletSection from "../../components/checkout/WalletSection";
import PaymentMethod from "../../components/checkout/PaymentMethod";
import CheckoutSummary from "../../components/checkout/CheckoutSummary";
import PlaceOrderButton from "../../components/checkout/PlaceOrderButton";

const CheckoutPage = () => {
  const { addresses, fetchAddresses } = useAddressStore();
  const { fetchSettings } = useSettingStore();

  const {
    selectedAddress,
    couponCode,
    paymentMethod,
    useWallet,
    setSelectedAddress,
    fetchCheckoutSummary,
  } = useCheckoutStore();

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  // ======================================
  // Load Addresses
  // ======================================

  useEffect(() => {
    fetchAddresses();
  }, [fetchAddresses]);

  // ======================================
  // Select Default Address
  // ======================================

  useEffect(() => {
    if (selectedAddress || addresses.length === 0) return;

    const defaultAddress =
      addresses.find((address) => address.isDefault) || addresses[0];

    setSelectedAddress(defaultAddress);
  }, [addresses, selectedAddress, setSelectedAddress]);

  // ======================================
  // Refresh Checkout Summary
  // ======================================

  useEffect(() => {
    if (!selectedAddress?._id) return;

    fetchCheckoutSummary();
  }, [
    selectedAddress,
    couponCode,
    paymentMethod,
    useWallet,
    fetchCheckoutSummary,
  ]);

  return (
    <section className="bg-gray-50 py-10">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        {/* Header */}

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>

          <p className="mt-2 text-gray-500">
            Review your order and complete your purchase.
          </p>
        </div>

        {/* Layout */}

        <div className="grid gap-8 xl:grid-cols-[1fr_380px]">
          {/* Left */}

          <div className="space-y-6">
            <CheckoutAddress />

            <CouponSection />

            <WalletSection />

            <PaymentMethod />
          </div>

          {/* Right */}

          <aside className="h-fit xl:sticky xl:top-24">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <CheckoutSummary />

              <div className="mt-6 border-t pt-6">
                <PlaceOrderButton />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default CheckoutPage;
