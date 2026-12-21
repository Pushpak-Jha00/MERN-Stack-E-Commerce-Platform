import { Menu } from "lucide-react";

const MobileMenu = ({ onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open navigation menu"
      className="group flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:border-black hover:bg-black hover:text-white hover:shadow-md active:scale-95 lg:hidden"
    >
      <Menu
        size={22}
        className="transition-transform duration-300 group-hover:rotate-90"
      />
    </button>
  );
};

export default MobileMenu;
