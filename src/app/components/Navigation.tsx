import { useState, useEffect } from "react";
import { Scale, Menu, X, Bell, ChevronDown } from "lucide-react";

type Page =
  | "home" | "dashboard" | "timeline" | "research"
  | "memorial" | "coach" | "storage" | "gallery"
  | "admin" | "notifications";

interface NavigationProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  notificationCount?: number;
}

interface NavItem {
  label: string;
  page: Page;
  submenu?: { label: string; page: Page }[];
}

const navItems: NavItem[] = [
  { label: "Home", page: "home" },
  { label: "Dashboard", page: "dashboard" },
  { label: "Timeline", page: "timeline" },
  {
    label: "Workspace",
    page: "memorial",
    submenu: [
      { label: "Research Hub", page: "research" },
      { label: "Memorial Workspace", page: "memorial" },
      { label: "Coach Review", page: "coach" },
      { label: "File Storage", page: "storage" },
    ],
  },
  { label: "Gallery", page: "gallery" },
  { label: "Admin", page: "admin" },
];

export function Navigation({ currentPage, onNavigate, notificationCount = 3 }: NavigationProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (page: Page) => {
    onNavigate(page);
    setMobileOpen(false);
    setOpenSubmenu(null);
  };

  const workspacePages: Page[] = ["research", "memorial", "coach", "storage"];
  const workspaceActive = workspacePages.includes(currentPage);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: "#0A2342",
        borderBottom: scrolled
          ? "1px solid rgba(212,160,23,0.35)"
          : "1px solid rgba(212,160,23,0.15)",
        boxShadow: scrolled ? "0 2px 20px rgba(7,25,47,0.5)" : "none",
      }}
    >
      {/* Top gold bar */}
      <div className="h-0.5 w-full" style={{ backgroundColor: "#D4A017", opacity: 0.8 }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <button
            onClick={() => handleNav("home")}
            className="flex items-center gap-3 group"
          >
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center transition-transform group-hover:scale-105"
              style={{ backgroundColor: "#D4A017" }}
            >
              <Scale size={17} style={{ color: "#0A2342" }} />
            </div>
            <div className="hidden sm:block text-left">
              <div
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "10px",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#D4A017",
                  lineHeight: 1,
                }}
              >
                Kisii University
              </div>
              <div
                style={{
                  fontFamily: "Playfair Display, serif",
                  fontSize: "13.5px",
                  fontWeight: 700,
                  color: "#F8F7F3",
                  lineHeight: 1.25,
                  marginTop: "2px",
                }}
              >
                Great Lakes Moot 2026
              </div>
            </div>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center">
            {navItems.map((item) => {
              const isActive =
                item.page === currentPage ||
                (item.label === "Workspace" && workspaceActive);

              if (item.submenu) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenSubmenu(item.label)}
                    onMouseLeave={() => setOpenSubmenu(null)}
                  >
                    <button
                      className="flex items-center gap-1.5 px-4 py-5 text-sm transition-colors"
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontWeight: isActive ? 700 : 500,
                        color: isActive ? "#D4A017" : "rgba(248,247,243,0.8)",
                        borderBottom: isActive ? "2px solid #D4A017" : "2px solid transparent",
                      }}
                    >
                      {item.label}
                      <ChevronDown
                        size={12}
                        style={{
                          transition: "transform 0.2s",
                          transform: openSubmenu === item.label ? "rotate(180deg)" : "none",
                        }}
                      />
                    </button>

                    {openSubmenu === item.label && (
                      <div
                        className="absolute top-full left-0 py-1 rounded-b-lg min-w-48"
                        style={{
                          backgroundColor: "#0d2d4f",
                          border: "1px solid rgba(212,160,23,0.25)",
                          borderTop: "none",
                          boxShadow: "0 12px 32px rgba(7,25,47,0.6)",
                        }}
                      >
                        {item.submenu.map((sub) => (
                          <button
                            key={sub.page}
                            onClick={() => handleNav(sub.page)}
                            className="w-full text-left px-4 py-2.5 text-sm transition-all hover:bg-white/5"
                            style={{
                              fontFamily: "Inter, sans-serif",
                              color:
                                currentPage === sub.page
                                  ? "#D4A017"
                                  : "rgba(248,247,243,0.78)",
                              fontWeight: currentPage === sub.page ? 600 : 400,
                              borderLeft:
                                currentPage === sub.page
                                  ? "2px solid #D4A017"
                                  : "2px solid transparent",
                            }}
                          >
                            {sub.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.page}
                  onClick={() => handleNav(item.page)}
                  className="px-4 py-5 text-sm transition-colors"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? "#D4A017" : "rgba(248,247,243,0.8)",
                    borderBottom: isActive ? "2px solid #D4A017" : "2px solid transparent",
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Notification bell */}
            <button
              onClick={() => handleNav("notifications")}
              className="relative p-2.5 rounded-full transition-colors hover:bg-white/10"
            >
              <Bell size={17} style={{ color: "rgba(248,247,243,0.8)" }} />
              {notificationCount > 0 && (
                <span
                  className="absolute top-1 right-1 w-4 h-4 rounded-full flex items-center justify-center"
                  style={{
                    backgroundColor: "#DC2626",
                    color: "white",
                    fontSize: "9px",
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 700,
                  }}
                >
                  {notificationCount}
                </span>
              )}
            </button>

            {/* User chip */}
            <div
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full"
              style={{
                backgroundColor: "rgba(212,160,23,0.12)",
                border: "1px solid rgba(212,160,23,0.25)",
              }}
            >
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "#D4A017" }}
              >
                <span
                  style={{
                    fontFamily: "Playfair Display, serif",
                    fontSize: "10px",
                    fontWeight: 800,
                    color: "#0A2342",
                  }}
                >
                  K
                </span>
              </div>
              <span
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "12px",
                  color: "rgba(248,247,243,0.8)",
                  fontWeight: 500,
                }}
              >
                Kingsley
              </span>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 rounded transition-colors hover:bg-white/10"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X size={20} color="white" />
              ) : (
                <Menu size={20} color="white" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden"
          style={{
            backgroundColor: "#0d2d4f",
            borderTop: "1px solid rgba(212,160,23,0.2)",
          }}
        >
          <div className="px-4 py-3 space-y-0.5">
            {navItems.map((item) => (
              <div key={item.label}>
                {item.submenu ? (
                  <>
                    <div
                      className="px-3 py-2 text-sm font-semibold"
                      style={{ fontFamily: "Inter, sans-serif", color: "#D4A017" }}
                    >
                      {item.label}
                    </div>
                    <div className="pl-3 space-y-0.5 border-l" style={{ borderColor: "rgba(212,160,23,0.25)" }}>
                      {item.submenu.map((sub) => (
                        <button
                          key={sub.page}
                          onClick={() => handleNav(sub.page)}
                          className="w-full text-left px-3 py-2 rounded text-sm transition-colors hover:bg-white/5"
                          style={{
                            fontFamily: "Inter, sans-serif",
                            color:
                              currentPage === sub.page
                                ? "#D4A017"
                                : "rgba(248,247,243,0.72)",
                            fontWeight: currentPage === sub.page ? 600 : 400,
                          }}
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <button
                    onClick={() => handleNav(item.page)}
                    className="w-full text-left px-3 py-2 rounded text-sm transition-colors hover:bg-white/5"
                    style={{
                      fontFamily: "Inter, sans-serif",
                      color:
                        currentPage === item.page
                          ? "#D4A017"
                          : "rgba(248,247,243,0.8)",
                      fontWeight: currentPage === item.page ? 700 : 400,
                    }}
                  >
                    {item.label}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
