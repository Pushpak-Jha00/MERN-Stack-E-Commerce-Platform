import { Mail, Phone, User } from "lucide-react";

const OrderCustomerCard = ({ user }) => {
  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="mb-6 text-xl font-bold">Customer Information</h2>

      <div className="space-y-5">
        {/* Name */}
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-indigo-100 p-2 text-indigo-600">
            <User size={20} />
          </div>

          <div>
            <p className="text-sm text-gray-500">Customer Name</p>

            <p className="font-semibold text-gray-900">
              {user ? `${user.firstName} ${user.lastName}` : "Not Available"}
            </p>
          </div>
        </div>

        {/* Email */}
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-blue-100 p-2 text-blue-600">
            <Mail size={20} />
          </div>

          <div>
            <p className="text-sm text-gray-500">Email Address</p>

            <p className="font-medium text-gray-800">
              {user?.email || "Not Available"}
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

            <p className="font-medium text-gray-800">
              {user?.phone || "Not Available"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderCustomerCard;
