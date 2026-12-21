import { User, Phone, MapPin, Landmark, Globe, MapPinned } from "lucide-react";

const OrderShippingCard = ({ address }) => {
  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="mb-6 text-xl font-bold">Shipping Address</h2>

      <div className="space-y-5">
        {/* Customer */}
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-indigo-100 p-2 text-indigo-600">
            <User size={20} />
          </div>

          <div>
            <p className="text-sm text-gray-500">Recipient</p>

            <p className="font-semibold text-gray-900">
              {address?.fullName || "Not Available"}
            </p>
          </div>
        </div>

        {/* Phone */}
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-green-100 p-2 text-green-600">
            <Phone size={20} />
          </div>

          <div>
            <p className="text-sm text-gray-500">Phone Number</p>

            <p className="font-medium">{address?.phone || "Not Available"}</p>

            {address?.alternatePhone && (
              <p className="text-sm text-gray-500">
                Alt: {address.alternatePhone}
              </p>
            )}
          </div>
        </div>

        {/* Address */}
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-blue-100 p-2 text-blue-600">
            <MapPin size={20} />
          </div>

          <div>
            <p className="text-sm text-gray-500">Address</p>

            <p>{address?.addressLine1}</p>

            {address?.addressLine2 && <p>{address.addressLine2}</p>}
          </div>
        </div>

        {/* Landmark */}
        {address?.landmark && (
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-orange-100 p-2 text-orange-600">
              <Landmark size={20} />
            </div>

            <div>
              <p className="text-sm text-gray-500">Landmark</p>

              <p>{address.landmark}</p>
            </div>
          </div>
        )}

        {/* City / State */}
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-purple-100 p-2 text-purple-600">
            <MapPinned size={20} />
          </div>

          <div>
            <p className="text-sm text-gray-500">City & State</p>

            <p>
              {address?.city}, {address?.state}
            </p>

            <p>{address?.postalCode}</p>
          </div>
        </div>

        {/* Country */}
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-cyan-100 p-2 text-cyan-600">
            <Globe size={20} />
          </div>

          <div>
            <p className="text-sm text-gray-500">Country</p>

            <p>{address?.country}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderShippingCard;
