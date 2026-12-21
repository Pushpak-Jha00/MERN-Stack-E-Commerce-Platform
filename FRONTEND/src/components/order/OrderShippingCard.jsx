import {
  MapPin,
  Phone,
  User,
  Landmark,
  MapPinned,
  ShieldCheck,
  Home,
} from "lucide-react";

const OrderShippingCard = ({ order }) => {
  const address = order.shippingAddress;

  return (
    <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
      {/* Header */}

      <div className="border-b bg-gradient-to-r from-indigo-600 to-purple-600 px-7 py-5 text-white">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-white/20 p-3">
            <MapPinned size={24} />
          </div>

          <div>
            <h2 className="text-xl font-bold">Shipping Address</h2>

            <p className="text-sm text-indigo-100">Delivery Information</p>
          </div>
        </div>
      </div>

      {/* Body */}

      <div className="space-y-6 p-7">
        {/* Customer */}

        <div className="rounded-2xl bg-gray-50 p-5">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-indigo-100 p-3">
              <User size={22} className="text-indigo-600" />
            </div>

            <div>
              <p className="text-xs uppercase tracking-wider text-gray-500">
                Recipient
              </p>

              <h3 className="mt-1 text-lg font-bold">{address.fullName}</h3>
            </div>
          </div>
        </div>

        {/* Contact */}

        <div className="rounded-2xl border border-gray-200 p-5">
          <div className="mb-4 flex items-center gap-2">
            <Phone size={18} className="text-indigo-600" />

            <h4 className="font-semibold">Contact Details</h4>
          </div>

          <div className="space-y-2 text-gray-700">
            <p>{address.phone}</p>

            {address.alternatePhone && (
              <p className="text-gray-500">
                Alternate : {address.alternatePhone}
              </p>
            )}
          </div>
        </div>

        {/* Address */}

        <div className="rounded-2xl border border-gray-200 p-5">
          <div className="mb-4 flex items-center gap-2">
            <Home size={18} className="text-indigo-600" />

            <h4 className="font-semibold">Delivery Address</h4>
          </div>

          <div className="space-y-2 text-gray-700">
            <div className="flex items-start gap-2">
              <MapPin size={18} className="mt-1 text-gray-400" />

              <div>
                <p>{address.addressLine1}</p>

                {address.addressLine2 && <p>{address.addressLine2}</p>}
              </div>
            </div>

            {address.landmark && (
              <div className="flex items-center gap-2">
                <Landmark size={16} className="text-gray-400" />

                <span>{address.landmark}</span>
              </div>
            )}

            <p>
              {address.city}, {address.state}
            </p>

            <p>
              {address.country} - {address.postalCode}
            </p>
          </div>
        </div>

        {/* Verification */}

        <div className="rounded-2xl border border-green-200 bg-green-50 p-4">
          <div className="flex items-center gap-3">
            <ShieldCheck size={22} className="text-green-600" />

            <div>
              <h4 className="font-semibold text-green-700">Address Verified</h4>

              <p className="text-sm text-green-600">
                Your order will be delivered to this verified shipping address.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderShippingCard;
