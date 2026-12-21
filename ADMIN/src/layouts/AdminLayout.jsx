import { Outlet } from "react-router-dom";

import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";

const AdminLayout = () => {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* ======================================
          Sidebar
      ====================================== */}

      <aside className="fixed left-0 top-0 z-40 h-screen w-72 border-r border-slate-200 bg-white shadow-sm">
        <Sidebar />
      </aside>

      {/* ======================================
          Main Content
      ====================================== */}

      <div className="ml-72 flex flex-1 flex-col">
        {/* Header */}

        <div className="sticky top-0 z-30 border-b border-slate-200 bg-slate-50/90 backdrop-blur">
          <Header />
        </div>

        {/* Page Content */}

        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
