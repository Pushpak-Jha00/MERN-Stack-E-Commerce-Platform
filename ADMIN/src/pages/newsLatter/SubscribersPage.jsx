import { useEffect } from "react";
import { Mail } from "lucide-react";

import useNewsletterStore from "../../store/newsletter.store";

import SubscriberTable from "../../components/newsLatter/SubscriberTable";

const SubscribersPage = () => {
  const { subscribers, loading, fetchSubscribers } = useNewsletterStore();

  useEffect(() => {
    fetchSubscribers();
  }, [fetchSubscribers]);

  return (
    <div className="space-y-8">
      {/* Header */}

      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Mail className="text-indigo-600" />

            <h1 className="text-3xl font-bold">Newsletter Subscribers</h1>
          </div>

          <p className="mt-2 text-gray-500">
            Manage all newsletter subscribers.
          </p>
        </div>

        <div className="rounded-xl bg-indigo-50 px-5 py-3">
          <p className="text-sm text-gray-500">Total Subscribers</p>

          <h2 className="text-2xl font-bold text-indigo-600">
            {subscribers.length}
          </h2>
        </div>
      </div>

      <SubscriberTable subscribers={subscribers} loading={loading} />
    </div>
  );
};

export default SubscribersPage;
