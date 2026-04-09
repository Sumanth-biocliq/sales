import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  Users,
  Bell,
  Settings,
  ChevronRight,
  Menu,
  X,
  Plus,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  route: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

export default function Sidebar() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    setIsMac(navigator.platform.toUpperCase().indexOf('MAC') >= 0);
  }, []);

  const mainItems: NavItem[] = [
    {
      label: "Overview",
      route: "/overview",
      icon: LayoutDashboard,
    },
    {
      label: "Clients",
      route: "/clients",
      icon: Users,
    },
    {
      label: "Alerts",
      route: "/alerts",
      icon: Bell,
      badge: 3,
    },
    {
      label: "Settings",
      route: "/settings",
      icon: Settings,
    },
  ];

  const productFilters = [
    { label: "UROLOGIQ", route: "/clients?product=urologiq" },
    { label: "Corsight", route: "/clients?product=corsight" },
  ];

  const isActive = (route: string) => {
    if (route.includes("?")) {
      return location === route;
    }
    return location === route || (route !== "/" && location.startsWith(route));
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-0 left-0 right-0 glass-card z-50 p-4 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">B</span>
          </div>
          <span className="font-bold text-sm tracking-widest text-foreground">BIOCLIQ</span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 hover:bg-white/5 rounded-full transition-all"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={cn(
          "fixed lg:sticky top-0 left-0 h-screen w-72 bg-sidebar border-r border-white/5 flex flex-col z-40 transition-all duration-500 ease-in-out font-sans",
          "lg:translate-x-0 border-r border-white/5",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Logo Section */}
        <div className="px-8 py-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/10">
              <span className="text-white font-extrabold text-lg">B</span>
            </div>
            <div>
              <h1 className="font-bold text-base tracking-widest text-foreground">
                BIOCLIQ
              </h1>
              <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-medium leading-none mt-1">
                Enterprise Dashboard
              </p>
            </div>
          </div>
        </div>

        {/* Search Shortcut */}
        <div className="px-4 mb-6">
          <button
            onClick={() => {
              const event = new KeyboardEvent("keydown", {
                key: "k",
                ctrlKey: !isMac,
                metaKey: isMac,
              });
              document.dispatchEvent(event);
            }}
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/5 border border-white/5 text-muted-foreground hover:bg-white/10 transition-all group"
          >
            <div className="flex items-center gap-3">
              <Search className="w-4 h-4 group-hover:text-primary transition-colors" />
              <span className="text-xs font-semibold">Search...</span>
            </div>
            <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border border-white/10 bg-white/5 px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
              <span className="text-xs">{isMac ? "⌘" : "Ctrl"}</span>K
            </kbd>
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
          {mainItems.map((item) => (
            <Link
              key={item.route}
              href={item.route}
              className={cn(
                "group flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300",
                isActive(item.route)
                  ? "bg-white/5 text-primary"
                  : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
              )}
              onClick={() => setMobileOpen(false)}
            >
              <div className="flex items-center gap-4">
                <item.icon className={cn(
                  "w-5 h-5 transition-transform duration-300 group-hover:scale-110",
                  isActive(item.route) ? "text-primary" : "text-muted-foreground group-hover:text-primary"
                )} />
                <span className="text-sm font-semibold tracking-wide">
                  {item.label}
                </span>
              </div>
              {item.badge !== undefined && (isActive(item.route) ? null : (
                <span className="bg-primary/20 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full border border-primary/30">
                  {item.badge}
                </span>
              ))}
            </Link>
          ))}
        </nav>

        {/* Action Center */}
        <div className="p-6 m-4 glass-card rounded-2xl border border-white/5">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-4">
            Management
          </p>
          <div className="space-y-3">
            <Link 
              href="/clients/new" 
              className="flex items-center gap-3 px-3 py-2 text-xs font-semibold text-primary hover:bg-primary/10 rounded-lg transition-colors border border-primary/20"
              onClick={() => setMobileOpen(false)}
            >
              <Plus className="w-4 h-4" />
              Onboard Client
            </Link>
          </div>
        </div>

        {/* Footer info */}
        <div className="px-8 py-6 border-t border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
              Service Operations Active
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}

