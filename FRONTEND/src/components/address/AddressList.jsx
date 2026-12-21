import { useEffect } from "react";

import useAddressStore from "../../store/address.store";

import AddressCard from "./AddressCard";
import EmptyAddress from "./EmptyAddress";
import AddressSkeleton from "./AddressSkeleton";

const AddressList = ({ selectable = false, onEdit, showActions = true }) => {
  const {
    addresses,
    selectedAddress,
    loading,
    fetchAddresses,
    selectAddress,
    removeAddress,
    makeDefaultAddress,
  } = useAddressStore();

  useEffect(() => {
    fetchAddresses();
  }, []);

  if (loading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {[...Array(3)].map((_, index) => (
          <AddressSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (!addresses.length) {
    return <EmptyAddress />;
  }

  return (
    <section className="space-y-6">
      {/* Header */}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Saved Addresses</h2>

          <p className="mt-1 text-gray-500">
            {addresses.length}{" "}
            {addresses.length === 1 ? "address" : "addresses"} available
          </p>
        </div>
      </div>

      {/* Address Grid */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {addresses.map((address) => (
          <AddressCard
            key={address._id}
            address={address}
            selectable={selectable}
            selected={selectedAddress?._id === address._id}
            onSelect={selectAddress}
            onEdit={showActions ? onEdit : undefined}
            onDelete={showActions ? removeAddress : undefined}
            onMakeDefault={showActions ? makeDefaultAddress : undefined}
          />
        ))}
      </div>
    </section>
  );
};

export default AddressList;
