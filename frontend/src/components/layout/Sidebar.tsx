import { NavLink, Link } from "react-router-dom";

import {
  LayoutDashboard,
  TriangleAlert,
  ScrollText,
  ChartNoAxesCombined,
  BrainCircuit,
  FolderKanban,
  Users,
  FileChartColumn,
  Settings,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react";

import Logo from "../common/Logo";

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (value: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (value: boolean) => void;
}

const menuGroups = [
  {
    title: "Monitoring",
    items: [
      {
        name: "Overview",
        icon: LayoutDashboard,
        path: "/dashboard",
      },
      {
        name: "Incidents",
        icon: TriangleAlert,
        path: "/incidents",
      },
      {
        name: "Log Explorer",
        icon: ScrollText,
        path: "/logs",
      },
    ],
  },
  {
    title: "Intelligence",
    items: [
      {
        name: "Analytics",
        icon: ChartNoAxesCombined,
        path: "/analytics",
      },
      {
        name: "AI Insights",
        icon: BrainCircuit,
        path: "/insights",
      },
    ],
  },
  {
    title: "Workspace",
    items: [
      {
        name: "Projects",
        icon: FolderKanban,
        path: "/projects",
      },
      {
        name: "Team",
        icon: Users,
        path: "/team",
      },
      {
        name: "Reports",
        icon: FileChartColumn,
        path: "/reports",
      },
      {
        name: "Settings",
        icon: Settings,
        path: "/settings",
      },
    ],
  },
];

const Sidebar = ({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
}: SidebarProps) => {

  const compact = collapsed && !mobileOpen;

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-black/40
          backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 z-50
          h-dvh flex flex-col
          bg-linear-to-b
          from-[#32121D]
          via-[#511C2C]
          to-[#69253A]
          text-white
          transition-all duration-300
          ${compact ? "lg:w-20" : "lg:w-64"}
          w-64
          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
      >
        {/* Brand section */}
        <div
          className="h-20 flex items-center
          justify-between px-5
          border-b border-white/10 shrink-0"
        >
          {!compact && (
            <Logo className="w-32 brightness-0 invert" />
          )}

          <button
            type="button"
            aria-label={
              compact ? "Expand sidebar" : "Collapse sidebar"
            }
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex p-2
            rounded-lg text-white/70
            hover:bg-white/10 hover:text-white
            transition-colors"
          >
            {compact ? (
              <PanelLeftOpen size={20} />
            ) : (
              <PanelLeftClose size={20} />
            )}
          </button>

          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-2 text-white/80"
          >
            <X size={22} />
          </button>
        </div>

        {/* Navigation */}
        <nav
          aria-label="Main navigation"
          className="flex-1 overflow-y-auto
          px-3 py-5 space-y-6"
        >
          {menuGroups.map((group) => (
            <div key={group.title}>

              {!compact && (
                <p
                  className="px-4 mb-2
                  text-[10px] font-semibold
                  tracking-[0.18em] uppercase
                  text-[#E2B79F]"
                >
                  {group.title}
                </p>
              )}

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      title={item.name}
                      aria-label={item.name}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) => `
                        relative flex items-center gap-3
                        px-4 py-3 rounded-xl
                        text-sm font-medium
                        transition-all duration-200
                        ${compact ? "justify-center" : ""}
                        ${
                          isActive
                            ? "bg-white/15 text-white"
                            : "text-white/70 hover:bg-white/8 hover:text-white"
                        }
                      `}
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && (
                            <span
                              className="absolute left-0
                              w-1 h-5 rounded-r-full
                              bg-[#E8B99A]"
                            />
                          )}

                          <Icon
                            size={19}
                            strokeWidth={1.8}
                            className={
                              isActive
                                ? "text-[#F1C6A8]"
                                : ""
                            }
                          />

                          {!compact && (
                            <span>{item.name}</span>
                          )}
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* User profile */}
        <div
          className="border-t border-white/10
          p-4 shrink-0"
        >
          <div
            className={`flex items-center gap-3 ${
              compact ? "justify-center" : ""
            }`}
          >
            <div
              className="w-10 h-10 rounded-full
              bg-[#E8B99A] text-[#521D2D]
              flex items-center justify-center
              font-bold text-sm shrink-0"
            >
              RV
            </div>

            {!compact && (
              <>
                <div className="flex-1 min-w-0">

                  <p
                    className="text-sm font-semibold
                    text-white truncate"
                  >
                    Rakshitha V
                  </p>

                  <p className="text-xs text-white/60 mt-1">
                    Administrator
                  </p>

                </div>

                <Link
                  to="/login"
                  title="Sign out"
                  aria-label="Sign out"
                  className="text-white/60
                  hover:text-white transition-colors"
                >
                  <LogOut size={18} />
                </Link>
              </>
            )}
          </div>
        </div>

      </aside>
    </>
  );
};

export default Sidebar;