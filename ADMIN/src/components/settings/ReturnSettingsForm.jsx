import useSettingStore from "../../store/setting.store";

const ReturnSettingsForm = () => {
  const { settings, updateSection } = useSettingStore();

  const returns = settings?.returns || {};

  const handleToggle = (field) => {
    updateSection("returns", {
      [field]: !returns[field],
    });
  };

  const Toggle = ({ label, description, field }) => (
    <div className="flex items-center justify-between rounded-lg border p-4">
      <div>
        <h3 className="font-medium">{label}</h3>

        <p className="mt-1 text-sm text-gray-500">{description}</p>
      </div>

      <button
        type="button"
        onClick={() => handleToggle(field)}
        className={`relative h-7 w-14 rounded-full transition ${
          returns[field] ? "bg-indigo-600" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${
            returns[field] ? "left-8" : "left-1"
          }`}
        />
      </button>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}

      <div>
        <h2 className="text-xl font-semibold">Return Settings</h2>

        <p className="text-sm text-gray-500">
          Configure return and replacement policies.
        </p>
      </div>

      {/* Toggles */}

      <div className="space-y-4">
        <Toggle
          label="Enable Returns"
          description="Allow customers to submit return requests."
          field="returnEnabled"
        />

        <Toggle
          label="Enable Replacements"
          description="Allow customers to request replacements."
          field="replacementEnabled"
        />
      </div>
    </div>
  );
};

export default ReturnSettingsForm;
