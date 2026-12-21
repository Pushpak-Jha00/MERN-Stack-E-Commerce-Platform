import { Trash2 } from "lucide-react";

import useNewsletterStore from "../../store/newsletter.store";

const SubscriberTable = ({ subscribers, loading }) => {
  const { removeSubscriber } = useNewsletterStore();

  // ======================================
  // Loading
  // ======================================

  if (loading) {
    return (
      <div className="overflow-hidden rounded-2xl bg-white shadow">
        <div className="animate-pulse p-8">
          <div className="mb-6 h-6 w-56 rounded bg-gray-200" />

          {[...Array(6)].map((_, index) => (
            <div key={index} className="mb-4 h-12 rounded bg-gray-100" />
          ))}
        </div>
      </div>
    );
  }

  // ======================================
  // Empty State
  // ======================================

  if (!subscribers.length) {
    return (
      <div className="rounded-2xl bg-white p-12 text-center shadow">
        <h3 className="text-xl font-semibold">No Subscribers Found</h3>

        <p className="mt-2 text-gray-500">
          Newsletter subscribers will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          {/* Header */}

          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                Email
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                Status
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                Subscribed On
              </th>

              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">
                Action
              </th>
            </tr>
          </thead>

          {/* Body */}

          <tbody className="divide-y divide-gray-100">
            {subscribers.map((subscriber) => (
              <tr key={subscriber._id} className="transition hover:bg-gray-50">
                {/* Email */}

                <td className="px-6 py-4 font-medium text-gray-800">
                  {subscriber.email}
                </td>

                {/* Status */}

                <td className="px-6 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      subscriber.isSubscribed
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {subscriber.isSubscribed ? "Subscribed" : "Unsubscribed"}
                  </span>
                </td>

                {/* Date */}

                <td className="px-6 py-4 text-gray-600">
                  {new Date(subscriber.subscribedAt).toLocaleDateString()}
                </td>

                {/* Action */}

                <td className="px-6 py-4 text-center">
                  <button
                    onClick={() => removeSubscriber(subscriber._id)}
                    className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SubscriberTable;
