import useSettingStore from "../../store/setting.store";

const SeoSettingsForm = () => {
  const { settings, updateSection } = useSettingStore();

  const seo = settings?.seo || {};

  const handleChange = (e) => {
    const { name, value } = e.target;

    updateSection("seo", {
      [name]: value,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-semibold">SEO Settings</h2>

        <p className="text-sm text-gray-500">
          Configure your website SEO information.
        </p>
      </div>

      {/* Form */}
      <div className="space-y-6">
        {/* Website Title */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Website Title
          </label>

          <input
            type="text"
            name="title"
            value={seo.title || ""}
            onChange={handleChange}
            className="w-full rounded-lg border px-4 py-2 outline-none focus:border-indigo-500"
          />
        </div>

        {/* Meta Description */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Meta Description
          </label>

          <textarea
            rows={4}
            name="description"
            value={seo.description || ""}
            onChange={handleChange}
            className="w-full rounded-lg border px-4 py-2 outline-none focus:border-indigo-500"
          />
        </div>

        {/* Keywords */}
        <div>
          <label className="mb-2 block text-sm font-medium">Keywords</label>

          <input
            type="text"
            name="keywords"
            value={seo.keywords || ""}
            onChange={handleChange}
            placeholder="fashion, clothing, shirts, shoes"
            className="w-full rounded-lg border px-4 py-2 outline-none focus:border-indigo-500"
          />

          <p className="mt-1 text-xs text-gray-500">
            Separate keywords with commas.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SeoSettingsForm;
