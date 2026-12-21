import useSettingStore from "../../store/setting.store";

const GeneralSettingsForm = () => {
  const {
    settings,
    updateSection,

    logoFile,
    faviconFile,

    setLogoFile,
    setFaviconFile,
  } = useSettingStore();

  const general = settings?.general || {};

  const handleChange = (e) => {
    const { name, value } = e.target;

    updateSection("general", {
      [name]: value,
    });
  };

  const logoPreview = logoFile
    ? URL.createObjectURL(logoFile)
    : general.logo?.url;

  const faviconPreview = faviconFile
    ? URL.createObjectURL(faviconFile)
    : general.favicon?.url;

  return (
    <div className="space-y-8">
      {/* Header */}

      <div>
        <h2 className="text-xl font-semibold">General Settings</h2>

        <p className="text-sm text-gray-500">Manage your store information.</p>
      </div>

      {/* Images */}

      <div className="grid gap-8 md:grid-cols-2">
        {/* Logo */}

        <div>
          <label className="mb-3 block text-sm font-medium">Store Logo</label>

          <div className="rounded-xl border p-5">
            {logoPreview ? (
              <img
                src={logoPreview}
                alt="Logo"
                className="mx-auto mb-4 h-28 object-contain"
              />
            ) : (
              <div className="mb-4 flex h-28 items-center justify-center rounded-lg bg-gray-100 text-sm text-gray-400">
                No Logo
              </div>
            )}

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setLogoFile(e.target.files[0])}
              className="w-full text-sm"
            />
          </div>
        </div>

        {/* Favicon */}

        <div>
          <label className="mb-3 block text-sm font-medium">Favicon</label>

          <div className="rounded-xl border p-5">
            {faviconPreview ? (
              <img
                src={faviconPreview}
                alt="Favicon"
                className="mx-auto mb-4 h-20 w-20 object-contain"
              />
            ) : (
              <div className="mb-4 flex h-20 items-center justify-center rounded-lg bg-gray-100 text-sm text-gray-400">
                No Favicon
              </div>
            )}

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFaviconFile(e.target.files[0])}
              className="w-full text-sm"
            />
          </div>
        </div>
      </div>

      {/* Store Information */}

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium">Store Name</label>

          <input
            type="text"
            name="storeName"
            value={general.storeName || ""}
            onChange={handleChange}
            className="w-full rounded-lg border px-4 py-2 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Store Email</label>

          <input
            type="email"
            name="storeEmail"
            value={general.storeEmail || ""}
            onChange={handleChange}
            className="w-full rounded-lg border px-4 py-2 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Support Phone
          </label>

          <input
            type="text"
            name="supportPhone"
            value={general.supportPhone || ""}
            onChange={handleChange}
            className="w-full rounded-lg border px-4 py-2 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-medium">
            Support Address
          </label>

          <textarea
            rows={4}
            name="supportAddress"
            value={general.supportAddress || ""}
            onChange={handleChange}
            className="w-full rounded-lg border px-4 py-2 focus:border-indigo-500 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

export default GeneralSettingsForm;
