import {
  CheckCircle2,
  Home,
  Briefcase,
  MapPin,
  Edit,
  Trash2,
  Star,
} from "lucide-react";

const AddressCard = ({
  address,
  selected = false,
  selectable = false,
  onSelect,
  onEdit,
  onDelete,
  onMakeDefault,
}) => {
  const getAddressIcon = () => {
    switch (address.addressType) {
      case "HOME":
        return <Home size={18} />;

      case "OFFICE":
        return <Briefcase size={18} />;

      default:
        return <MapPin size={18} />;
    }
  };

  return (
    <div
      onClick={() => selectable && onSelect?.(address)}
      className={`group relative overflow-hidden rounded-3xl border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
        selectable ? "cursor-pointer" : ""
      } ${
        selected
          ? "border-black ring-2 ring-black/80"
          : "border-gray-200 hover:border-gray-300"
      }`}
    >
      {/* Selected Badge */}

      {selected && (
        <div className="absolute right-4 top-4">
          <CheckCircle2 size={24} className="fill-green-600 text-white" />
        </div>
      )}

      {/* Header */}

      <div className="mb-6 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-gray-700">
              {getAddressIcon()}
            </div>

            <div>
              <h3 className="font-bold text-gray-900">{address.addressType}</h3>

              <p className="text-sm text-gray-500">Delivery Address</p>
            </div>
          </div>
        </div>

        {address.isDefault && (
          <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
            <Star size={12} fill="currentColor" />
            Default
          </span>
        )}
      </div>

      {/* Customer */}

      <div className="mb-5 border-b pb-5">
        <h4 className="text-lg font-semibold text-gray-900">
          {address.fullName}
        </h4>

        <p className="mt-1 text-gray-600">{address.phone}</p>

        {address.alternatePhone && (
          <p className="text-sm text-gray-500">
            Alternate: {address.alternatePhone}
          </p>
        )}
      </div>

      {/* Address */}

      <div className="space-y-2 text-sm leading-7 text-gray-600">
        <p>{address.addressLine1}</p>

        {address.addressLine2 && <p>{address.addressLine2}</p>}

        {address.landmark && (
          <p>
            <span className="font-medium text-gray-900">Landmark:</span>{" "}
            {address.landmark}
          </p>
        )}

        <p>
          {address.city}, {address.state}
        </p>

        <p>
          {address.country} - {address.postalCode}
        </p>
      </div>

      {/* Footer */}

      <div className="mt-8 flex items-center justify-between border-t pt-5">
        {!address.isDefault ? (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMakeDefault?.(address._id);
            }}
            className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-black hover:text-white"
          >
            Set Default
          </button>
        ) : (
          <span className="text-sm font-medium text-green-600">
            Default Address
          </span>
        )}

        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit?.(address);
            }}
            className="rounded-lg bg-gray-100 p-2 text-gray-700 transition hover:bg-black hover:text-white"
          >
            <Edit size={18} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete?.(address._id);
            }}
            className="rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-600 hover:text-white"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddressCard;
