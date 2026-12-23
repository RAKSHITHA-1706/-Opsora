import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  Layers,
  Settings,
  LogOut,
  TriangleAlert,
  CircleCheck,
  X,
} from "lucide-react";

interface TopbarProps {
  onMenuClick: () => void;
  project: string;
  setProject: (project: string) => void;
}

const projects = [
  "All Projects",
  "Payment Gateway",
  "E-Commerce API",
  "Authentication Service",
];

const searchItems = [
  { name: "Overview", path: "/dashboard" },
  { name: "Incidents", path: "/incidents" },
  { name: "Log Explorer", path: "/logs" },
  { name: "Analytics", path: "/analytics" },
  { name: "AI Insights", path: "/insights" },
  { name: "Projects", path: "/projects" },
  { name: "Team", path: "/team" },
  { name: "Reports", path: "/reports" },
  { name: "Settings", path: "/settings" },
];

const Topbar = ({
  onMenuClick,
  project,
  setProject,
}: TopbarProps) => {
  const [activeMenu, setActiveMenu] = useState<
    "project" | "notifications" | "profile" | "search" | null
  >(null);

  const [search, setSearch] = useState("");
  const [unread, setUnread] = useState(true);

  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setActiveMenu(null);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const filteredItems = searchItems.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-30
      bg-white/90 backdrop-blur-xl
      border-b border-border"
    >
      <div
        className="h-20 flex items-center justify-between
        px-4 md:px-8 gap-4"
      >
        {/* Left section */}
        <div className="flex items-center gap-4 min-w-0">

          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open navigation"
            className="lg:hidden text-heading"
          >
            <Menu size={23} />
          </button>

          {/* Project selector */}
          <div className="relative min-w-0">

            <button
              type="button"
              aria-expanded={activeMenu === "project"}
              onClick={() =>
                setActiveMenu(
                  activeMenu === "project" ? null : "project"
                )
              }
              className="flex items-center gap-3
              text-heading max-w-full"
            >

              <div
                className="hidden sm:flex items-center
                justify-center w-10 h-10 rounded-xl
                bg-primary-light text-primary"
              >
                <Layers size={20} />
              </div>

              <div className="text-left min-w-0">

                <p className="text-xs text-muted mb-0.5">
                  Opsora Workspace
                </p>

                <p
                  className="text-sm font-semibold
                  truncate max-w-32 sm:max-w-48"
                >
                  {project}
                </p>

              </div>

              <ChevronDown size={16} className="text-muted" />

            </button>

            {activeMenu === "project" && (
              <div
                className="absolute top-full left-0 mt-4
                w-60 bg-surface rounded-xl
                border border-border shadow-lg p-2"
              >
                {projects.map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => {
                      setProject(item);
                      setActiveMenu(null);
                    }}
                    className={`w-full text-left px-4 py-3
                    rounded-lg text-sm transition-colors
                    ${
                      project === item
                        ? "bg-primary-light text-primary font-semibold"
                        : "text-heading hover:bg-background"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}

          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-3 md:gap-5">

          {/* Search */}
          <div className="relative">

            <button
              type="button"
              aria-label="Search pages"
              onClick={() =>
                setActiveMenu(
                  activeMenu === "search" ? null : "search"
                )
              }
              className="flex items-center gap-3
              text-muted md:bg-background
              md:border md:border-border
              md:px-4 md:py-2.5 rounded-xl
              hover:text-primary transition-colors"
            >
              <Search size={18} />

              <span className="hidden md:block text-sm pr-12">
                Search pages...
              </span>
            </button>

            {activeMenu === "search" && (
              <div
                className="fixed top-20 left-4 right-4
                md:absolute md:top-full md:left-auto
                md:right-0 md:mt-3 md:w-80
                bg-surface border border-border
                rounded-2xl shadow-lg p-3"
              >
                <div
                  className="flex items-center gap-2
                  bg-background rounded-lg px-3 py-2"
                >
                  <Search size={17} className="text-muted" />

                  <input
                    autoFocus
                    aria-label="Search pages"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search pages..."
                    className="w-full bg-transparent
                    outline-none text-sm"
                  />

                  <button
                    type="button"
                    aria-label="Close search"
                    onClick={() => setActiveMenu(null)}
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="mt-2 max-h-64 overflow-y-auto">

                  {filteredItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => {
                        setSearch("");
                        setActiveMenu(null);
                      }}
                      className="block p-3 text-sm
                      rounded-lg hover:bg-primary-light
                      hover:text-primary"
                    >
                      {item.name}
                    </Link>
                  ))}

                  {filteredItems.length === 0 && (
                    <p className="p-3 text-sm text-muted">
                      No matching pages found.
                    </p>
                  )}

                </div>
              </div>
            )}
          </div>

          {/* Notifications */}
          <div className="relative">

            <button
              type="button"
              aria-label="Notifications"
              aria-expanded={activeMenu === "notifications"}
              onClick={() =>
                setActiveMenu(
                  activeMenu === "notifications"
                    ? null
                    : "notifications"
                )
              }
              className="relative p-2 text-muted
              hover:text-primary hover:bg-primary-light
              rounded-xl transition-colors"
            >
              <Bell size={21} />

              {unread && (
                <span
                  className="absolute top-1.5 right-2
                  h-2 w-2 rounded-full bg-critical
                  ring-2 ring-white"
                />
              )}
            </button>

            {activeMenu === "notifications" && (
              <div
                className="fixed top-20 left-4 right-4
                sm:absolute sm:top-full sm:left-auto
                sm:right-0 sm:mt-4 sm:w-80
                bg-surface border border-border
                rounded-2xl shadow-lg overflow-hidden"
              >
                <div
                  className="flex items-center justify-between
                  p-4 border-b border-border"
                >
                  <h3 className="font-semibold">
                    Notifications
                  </h3>

                  <button
                    type="button"
                    onClick={() => setUnread(false)}
                    className="text-xs text-primary font-medium"
                  >
                    Mark all read
                  </button>
                </div>

                <Link
                  to="/incidents"
                  onClick={() => setActiveMenu(null)}
                  className="flex gap-3 p-4
                  hover:bg-background border-b border-border"
                >
                  <TriangleAlert
                    size={20}
                    className="text-critical shrink-0"
                  />

                  <div>
                    <p className="text-sm font-medium">
                      High latency detected
                    </p>

                    <p className="text-xs text-muted mt-1">
                      Payment Gateway · 2 min ago
                    </p>
                  </div>
                </Link>

                <Link
                  to="/incidents"
                  onClick={() => setActiveMenu(null)}
                  className="flex gap-3 p-4 hover:bg-background"
                >
                  <CircleCheck
                    size={20}
                    className="text-healthy shrink-0"
                  />

                  <div>
                    <p className="text-sm font-medium">
                      Incident resolved
                    </p>

                    <p className="text-xs text-muted mt-1">
                      Authentication Service · 15 min ago
                    </p>
                  </div>
                </Link>
              </div>
            )}
          </div>

          {/* Divider */}
          <div
            className="hidden sm:block h-8 w-px bg-border"
          />

          {/* Profile */}
          <div className="relative">

            <button
              type="button"
              aria-label="Open profile menu"
              aria-expanded={activeMenu === "profile"}
              onClick={() =>
                setActiveMenu(
                  activeMenu === "profile" ? null : "profile"
                )
              }
              className="flex items-center gap-3"
            >
              <div
                className="w-10 h-10 rounded-full
                bg-primary-light text-primary
                flex items-center justify-center
                text-sm font-bold"
              >
                RV
              </div>

              <div className="hidden xl:block text-left">
                <p className="text-sm font-semibold">
                  Rakshitha V
                </p>

                <p className="text-xs text-muted">
                  Administrator
                </p>
              </div>

              <ChevronDown
                size={15}
                className="hidden xl:block text-muted"
              />
            </button>

            {activeMenu === "profile" && (
              <div
                className="absolute right-0 top-full mt-4
                w-52 bg-surface rounded-xl
                border border-border shadow-lg p-2"
              >
                <Link
                  to="/settings"
                  onClick={() => setActiveMenu(null)}
                  className="flex items-center gap-3
                  px-4 py-3 text-sm rounded-lg
                  hover:bg-background"
                >
                  <Settings size={17} />
                  Account settings
                </Link>

                <Link
                  to="/login"
                  className="flex items-center gap-3
                  px-4 py-3 text-sm rounded-lg
                  text-critical hover:bg-red-50"
                >
                  <LogOut size={17} />
                  Sign out
                </Link>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};

export default Topbar;