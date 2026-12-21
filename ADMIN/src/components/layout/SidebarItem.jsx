import { NavLink } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const SidebarItem = ({ icon: Icon, title, path }) => {
  return (
    <NavLink
      to={path}
      className={({ isActive }) =>
        `group relative flex items-center justify-between overflow-hidden rounded-xl px-4 py-3.5 transition-all duration-300 ${
          isActive
            ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/20"
            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
        }`
      }
    >
      {({ isActive }) => (
        <>
          {/* Active Indicator */}

          {isActive && (
            <span className="absolute left-0 top-2 h-10 w-1 rounded-r-full bg-white" />
          )}

          {/* Left Content */}

          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-300 ${
                isActive
                  ? "bg-white/15"
                  : "bg-slate-100 text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-600"
              }`}
            >
              <Icon size={20} strokeWidth={2} />
            </div>

            <span className="text-sm font-semibold tracking-wide">{title}</span>
          </div>

          {/* Arrow */}

          <ChevronRight
            size={18}
            className={`transition-all duration-300 ${
              isActive
                ? "translate-x-0 text-white"
                : "translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
            }`}
          />
        </>
      )}
    </NavLink>
  );
};

export default SidebarItem;
