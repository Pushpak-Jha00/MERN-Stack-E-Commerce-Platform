import { useState } from "react";
import { MapPin, Plus } from "lucide-react";

import useAddressStore from "../../store/address.store";
import useCheckoutStore from "../../store/checkout.store";

import AddressCard from "../address/AddressCard";
import AddressModal from "../address/AddressModal";
import EmptyAddress from "../address/EmptyAddress";

const CheckoutAddress = () => {
  const { addresses, loading, removeAddress, makeDefaultAddress } =
    useAddressStore();

  const { selectedAddress, setSelectedAddress } = useCheckoutStore();

  const [openModal, setOpenModal] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  const closeModal = () => {
    setEditingAddress(null);
    setOpenModal(false);
  };

  if (loading) {
    return (
      <div className="rounded-2xl border bg-white p-8 shadow-sm">
        <div className="animate-pulse space-y-4">
          <div className="h-6 w-52 rounded bg-gray-200" />

          <div className="h-28 rounded-xl bg-gray-100" />

          <div className="h-28 rounded-xl bg-gray-100" />
        </div>
      </div>
    );
  }

  return (
    <>
      <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        {/* Header */}

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <MapPin size={22} className="text-indigo-600" />

              <h2 className="text-xl font-bold text-gray-900">
                Delivery Address
              </h2>
            </div>

            <p className="mt-1 text-sm text-gray-500">
              {addresses.length}{" "}
              {addresses.length === 1 ? "Saved Address" : "Saved Addresses"}
            </p>
          </div>

          <button
            onClick={() => setOpenModal(true)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-black px-5 py-3 font-medium text-white transition hover:bg-gray-800"
          >
            <Plus size={18} />
            Add Address
          </button>
        </div>

        {/* Address List */}

        {addresses.length === 0 ? (
          <div className="rounded-xl border border-dashed bg-gray-50 p-10">
            <EmptyAddress />
          </div>
        ) : (
          <div className="space-y-4">
            {addresses.map((address) => (
              <AddressCard
                key={address._id}
                address={address}
                selectable
                selected={selectedAddress?._id === address._id}
                onSelect={setSelectedAddress}
                onDelete={removeAddress}
                onMakeDefault={makeDefaultAddress}
                onEdit={(address) => {
                  setEditingAddress(address);
                  setOpenModal(true);
                }}
              />
            ))}
          </div>
        )}
      </section>

      <AddressModal
        open={openModal}
        address={editingAddress}
        onClose={closeModal}
      />
    </>
  );
};

export default CheckoutAddress;
