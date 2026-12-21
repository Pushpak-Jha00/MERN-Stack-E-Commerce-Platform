import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

import useSettingStore from "../../store/setting.store";

const Logo = () => {
  const { settings } = useSettingStore();

  const logo = settings?.general?.logo?.url;

  const storeName = settings?.general?.storeName || "Fashion Store";

  return (
    <Link to="/" className="group flex items-center gap-3 transition">
      {logo ? (
        <img
          src={logo}
          alt={storeName}
          className="h-12 w-12 rounded-xl object-cover transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110"
        />
      ) : (
        <div className="rounded-xl bg-black p-2 text-white transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
          <ShoppingBag size={22} />
        </div>
      )}

      <div className="leading-tight">
        <h1 className="text-xl font-extrabold tracking-wide text-gray-900">
          {storeName}
        </h1>
      </div>
    </Link>
  );
};

export default Logo;
