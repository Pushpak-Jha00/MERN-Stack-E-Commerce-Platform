import useSettingStore from "../../store/setting.store";

const OrderSettingsForm = () => {
  const { settings, updateSection } = useSettingStore();

  const order = settings?.order || {};

  const handleChange = (e) => {
    const { name, value } = e.target;

    updateSection("order", {
      [name]: Number(value),
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-semibold">Order Settings</h2>

        <p className="text-sm text-gray-500">
          Configure GST, delivery charges and return policy.
        </p>
      </div>

      {/* Form */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* GST */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            GST Percentage (%)
          </label>

          <input
            type="number"
            name="gstPercentage"
            value={order.gstPercentage ?? ""}
            onChange={handleChange}
            className="w-full rounded-lg border px-4 py-2 outline-none focus:border-indigo-500"
          />
        </div>

        {/* Delivery Charge */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Delivery Charge (₹)
          </label>

          <input
            type="number"
            name="deliveryCharge"
            value={order.deliveryCharge ?? ""}
            onChange={handleChange}
            className="w-full rounded-lg border px-4 py-2 outline-none focus:border-indigo-500"
          />
        </div>

        {/* Free Delivery */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Free Delivery Amount (₹)
          </label>

          <input
            type="number"
            name="freeDeliveryAmount"
            value={order.freeDeliveryAmount ?? ""}
            onChange={handleChange}
            className="w-full rounded-lg border px-4 py-2 outline-none focus:border-indigo-500"
          />
        </div>

        {/* Return Window */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Return Window (Days)
          </label>

          <input
            type="number"
            name="returnWindowDays"
            value={order.returnWindowDays ?? ""}
            onChange={handleChange}
            className="w-full rounded-lg border px-4 py-2 outline-none focus:border-indigo-500"
          />
        </div>
      </div>
    </div>
  );
};

export default OrderSettingsForm;
