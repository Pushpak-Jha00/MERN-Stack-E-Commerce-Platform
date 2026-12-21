const SettingsTabs = ({ tabs, activeTab, onChange }) => {
  return (
    <div className="overflow-x-auto rounded-xl bg-white p-2 shadow">
      <div className="flex min-w-max gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => onChange(tab)}
            className={`rounded-lg px-5 py-2 text-sm font-medium transition ${
              activeTab === tab
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SettingsTabs;
