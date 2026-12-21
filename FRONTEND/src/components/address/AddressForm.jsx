import { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  User,
  Phone,
  Home,
  MapPin,
  Building,
  Globe,
  Hash,
  Truck,
  Check,
} from "lucide-react";

import useAddressStore from "../../store/address.store";

const inputClasses =
  "w-full rounded-xl border border-gray-300 bg-white px-11 py-3 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-black focus:ring-2 focus:ring-black/10";

const Field = ({ icon, children }) => (
  <div className="relative">
    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
      {icon}
    </span>
    {children}
  </div>
);

const AddressForm = ({ address = null, onSuccess }) => {
  const { createAddress, editAddress, loading } = useAddressStore();

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      fullName: "",
      phone: "",
      alternatePhone: "",
      addressLine1: "",
      addressLine2: "",
      landmark: "",
      city: "",
      state: "",
      country: "India",
      postalCode: "",
      addressType: "HOME",
      isDefault: false,
      deliveryInstructions: "",
    },
  });

  useEffect(() => {
    if (address) {
      reset(address);
    }
  }, [address, reset]);

  const onSubmit = async (data) => {
    let success = false;

    if (address) {
      success = await editAddress(address._id, data);
    } else {
      success = await createAddress(data);
    }

    if (success) {
      reset();
      onSuccess?.();
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-8 rounded-3xl bg-white p-6 shadow-sm md:p-8"
    >
      {/* Contact */}

      <div>
        <h3 className="mb-5 text-lg font-bold">Contact Information</h3>

        <div className="grid gap-5 md:grid-cols-2">
          <Field icon={<User size={18} />}>
            <input
              {...register("fullName")}
              placeholder="Full Name"
              className={inputClasses}
            />
          </Field>

          <Field icon={<Phone size={18} />}>
            <input
              {...register("phone")}
              placeholder="Phone Number"
              className={inputClasses}
            />
          </Field>

          <Field icon={<Phone size={18} />}>
            <input
              {...register("alternatePhone")}
              placeholder="Alternate Phone"
              className={inputClasses}
            />
          </Field>
        </div>
      </div>

      {/* Address */}

      <div>
        <h3 className="mb-5 text-lg font-bold">Address Details</h3>

        <div className="space-y-5">
          <Field icon={<Home size={18} />}>
            <input
              {...register("addressLine1")}
              placeholder="House No., Street"
              className={inputClasses}
            />
          </Field>

          <Field icon={<Building size={18} />}>
            <input
              {...register("addressLine2")}
              placeholder="Apartment, Area"
              className={inputClasses}
            />
          </Field>

          <Field icon={<MapPin size={18} />}>
            <input
              {...register("landmark")}
              placeholder="Landmark"
              className={inputClasses}
            />
          </Field>

          <div className="grid gap-5 md:grid-cols-2">
            <Field icon={<Building size={18} />}>
              <input
                {...register("city")}
                placeholder="City"
                className={inputClasses}
              />
            </Field>

            <Field icon={<MapPin size={18} />}>
              <input
                {...register("state")}
                placeholder="State"
                className={inputClasses}
              />
            </Field>

            <Field icon={<Globe size={18} />}>
              <input
                {...register("country")}
                placeholder="Country"
                className={inputClasses}
              />
            </Field>

            <Field icon={<Hash size={18} />}>
              <input
                {...register("postalCode")}
                placeholder="Postal Code"
                className={inputClasses}
              />
            </Field>
          </div>
        </div>
      </div>

      {/* Address Type */}

      <div>
        <h3 className="mb-5 text-lg font-bold">Delivery Preferences</h3>

        <div className="grid gap-5 md:grid-cols-2">
          <Field icon={<Truck size={18} />}>
            <select {...register("addressType")} className={inputClasses}>
              <option value="HOME">Home</option>
              <option value="OFFICE">Office</option>
              <option value="OTHER">Other</option>
            </select>
          </Field>

          <label className="flex items-center gap-3 rounded-xl border border-gray-300 px-4 py-3">
            <input
              type="checkbox"
              {...register("isDefault")}
              className="h-5 w-5 accent-black"
            />

            <span className="font-medium">Set as Default</span>
          </label>
        </div>

        <div className="mt-5">
          <textarea
            {...register("deliveryInstructions")}
            rows={4}
            placeholder="Delivery Instructions"
            className="w-full rounded-xl border border-gray-300 p-4 outline-none transition-all focus:border-black focus:ring-2 focus:ring-black/10"
          />
        </div>
      </div>

      {/* Button */}

      <button
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-black py-4 font-semibold text-white transition-all hover:bg-gray-900 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Check size={18} />

        {loading ? "Saving..." : address ? "Update Address" : "Save Address"}
      </button>
    </form>
  );
};

export default AddressForm;
