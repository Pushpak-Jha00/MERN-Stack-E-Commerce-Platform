import useSettingStore from "../../store/setting.store";

const PaymentSettingsForm = () => {
  const { settings, updateSection } = useSettingStore();

  const payment = settings?.payment || {};

  const handleToggle = (field) => {
    updateSection("payment", {
      [field]: !payment[field],
    });
  };

  const Toggle = ({ label, field }) => (
    <div className="flex items-center justify-between rounded-lg border p-4">
      <div>
        <h3 className="font-medium">{label}</h3>
      </div>

      <button
        type="button"
        onClick={() => handleToggle(field)}
        className={`relative h-7 w-14 rounded-full transition ${
          payment[field] ? "bg-indigo-600" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${
            payment[field] ? "left-8" : "left-1"
          }`}
        />
      </button>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}

      <div>
        <h2 className="text-xl font-semibold">Payment Settings</h2>

        <p className="text-sm text-gray-500">
          Enable or disable payment methods.
        </p>
      </div>

      {/* Toggles */}

      <div className="space-y-4">
        <Toggle label="Cash On Delivery (COD)" field="codEnabled" />

        <Toggle label="Stripe Payments" field="stripeEnabled" />

        <Toggle label="Wallet Payments" field="walletEnabled" />
      </div>
    </div>
  );
};

export default PaymentSettingsForm;
