import {
  LayoutDashboard,
  Package,
  Tags,
  Building2,
  ShoppingBag,
  RotateCcw,
  TicketPercent,
  Users,
  Settings,
  Image,
  Percent,
  Mail,
  ShieldCheck,
} from "lucide-react";

import SidebarItem from "./SidebarItem";

const Sidebar = () => {
  // ======================================
  // Navigation Sections
  // ======================================

  const sections = [
    {
      title: "Overview",
      menus: [
        {
          title: "Dashboard",
          icon: LayoutDashboard,
          path: "/dashboard",
        },
      ],
    },

    {
      title: "Catalog",
      menus: [
        {
          title: "Products",
          icon: Package,
          path: "/products",
        },
        {
          title: "Categories",
          icon: Tags,
          path: "/categories",
        },
        {
          title: "Brands",
          icon: Building2,
          path: "/brands",
        },
        {
          title: "Offers",
          icon: Percent,
          path: "/offers",
        },
        {
          title: "Banners",
          icon: Image,
          path: "/banners",
        },
      ],
    },

    {
      title: "Sales",
      menus: [
        {
          title: "Orders",
          icon: ShoppingBag,
          path: "/orders",
        },
        {
          title: "Return Requests",
          icon: RotateCcw,
          path: "/returns",
        },
        {
          title: "Coupons",
          icon: TicketPercent,
          path: "/coupons",
        },
      ],
    },

    {
      title: "Customers",
      menus: [
        {
          title: "Users",
          icon: Users,
          path: "/users",
        },
        {
          title: "Newsletter",
          icon: Mail,
          path: "/newsletter",
        },
      ],
    },

    {
      title: "System",
      menus: [
        {
          title: "Settings",
          icon: Settings,
          path: "/settings",
        },
      ],
    },
  ];

  return (
    <aside className="flex h-screen w-72 flex-col border-r border-slate-200 bg-white shadow-sm">
      {/* ======================================
          Brand
      ====================================== */}

      <div className="border-b border-slate-200 px-6 py-7">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg">
            <ShieldCheck size={24} />
          </div>

          <div>
            <h1 className="text-lg font-bold text-slate-900">Velora Studio</h1>

            <p className="text-sm text-slate-500">Admin Dashboard</p>
          </div>
        </div>
      </div>

      {/* ======================================
          Navigation
      ====================================== */}

      <nav className="flex-1 overflow-y-auto px-4 py-6">
        {sections.map((section) => (
          <div key={section.title} className="mb-8">
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              {section.title}
            </p>

            <div className="space-y-1">
              {section.menus.map((menu) => (
                <SidebarItem key={menu.path} {...menu} />
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* ======================================
          Footer
      ====================================== */}

      <div className="border-t border-slate-200 px-6 py-5">
        <p className="text-sm font-semibold text-slate-800">Velora Studio</p>

        <p className="mt-1 text-xs text-slate-500">Fashion Store Admin v1.0</p>
      </div>
    </aside>
  );
};

export default Sidebar;
