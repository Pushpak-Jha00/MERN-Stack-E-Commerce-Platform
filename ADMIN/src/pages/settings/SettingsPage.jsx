import { useEffect, useState } from "react";

import useSettingStore from "../../store/setting.store";

import SettingsTabs from "../../components/settings/SettingsTabs";

import GeneralSettingsForm from "../../components/settings/GeneralSettingsForm";
import OrderSettingsForm from "../../components/settings/OrderSettingsForm";
import PaymentSettingsForm from "../../components/settings/PaymentSettingsForm";
import ReturnSettingsForm from "../../components/settings/ReturnSettingsForm";
import SeoSettingsForm from "../../components/settings/SeoSettingsForm";

const tabs = ["General", "Order", "Payment", "Return", "SEO"];

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState("General");

  const { settings, loading, fetchSettings, saveSettings } = useSettingStore();

  useEffect(() => {
    fetchSettings();
  }, []);

  if (loading && !settings) {
    return (
      <div className="flex h-96 items-center justify-center">Loading...</div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>

        <p className="text-gray-500">Manage your store settings.</p>
      </div>

      {/* Tabs */}
      <SettingsTabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {/* Settings Form */}
      <div className="rounded-xl bg-white p-6 shadow">
        {activeTab === "General" && <GeneralSettingsForm />}

        {activeTab === "Order" && <OrderSettingsForm />}

        {activeTab === "Payment" && <PaymentSettingsForm />}

        {activeTab === "Return" && <ReturnSettingsForm />}

        {activeTab === "SEO" && <SeoSettingsForm />}
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={saveSettings}
          disabled={loading}
          className="rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
};

export default SettingsPage;
