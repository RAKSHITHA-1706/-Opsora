import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

const DashboardLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [project, setProject] = useState("All Projects");

  return (
    <div className="min-h-screen bg-background">

      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <div
        className={`
          min-h-screen transition-all duration-300
          ${collapsed ? "lg:ml-20" : "lg:ml-64"}
        `}
      >
        <Topbar
          onMenuClick={() => setMobileOpen(true)}
          project={project}
          setProject={setProject}
        />

        <main className="p-5 md:p-8">
          <Outlet context={{ project }} />
        </main>

      </div>
    </div>
  );
};

export default DashboardLayout;