import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard, FolderSearch, FileText, BarChart3, MapPin,
  Network, ShieldCheck, Sparkles, FileBarChart, Settings2,
  Bell, Activity, ChevronsLeft, ChevronsRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useState } from "react";

const items = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/investigations", label: "Investigations", icon: FolderSearch },
  { to: "/fir-explorer", label: "FIR Explorer", icon: FileText },
  { to: "/analytics", label: "Crime Analytics", icon: BarChart3 },
  { to: "/hotspots", label: "Hotspots", icon: MapPin },
  { to: "/network", label: "Criminal Network", icon: Network },
  { to: "/evidence", label: "Evidence", icon: ShieldCheck },
  { to: "/ai-investigator", label: "AI Investigator", icon: Sparkles },
  { to: "/reports", label: "Reports", icon: FileBarChart },
  { to: "/settings", label: "Settings", icon: Settings2 },
] as const;

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 76 : 260 }}
      transition={{ type: "spring", stiffness: 220, damping: 26 }}
      className="relative z-30 h-screen shrink-0 border-r border-white/5 bg-sidebar/70 backdrop-blur-2xl"
    >
      <div className="flex h-16 items-center gap-3 px-4">
        <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-electric to-royal shadow-[0_0_30px_-6px_var(--electric)]">
          <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/20" />
          <span className="font-mono text-[13px] font-bold text-white">K</span>
        </div>
        <AnimatePresence initial={false}>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -4 }}
              className="min-w-0"
            >
              <div className="text-[13px] font-semibold tracking-tight">KCIP</div>
              <div className="truncate text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                Karnataka · Intel Grid
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="ml-auto rounded-md p-1.5 text-muted-foreground hover:bg-white/5 hover:text-foreground"
        >
          {collapsed ? <ChevronsRight className="h-4 w-4" /> : <ChevronsLeft className="h-4 w-4" />}
        </button>
      </div>

      <nav className="mt-2 flex flex-col gap-0.5 px-2">
        {items.map((it) => {
          const active = pathname === it.to;
          const Icon = it.icon;
          return (
            <Link
              key={it.to}
              to={it.to}
              className={cn(
                "group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                active
                  ? "bg-white/5 text-foreground"
                  : "text-muted-foreground hover:bg-white/[0.03] hover:text-foreground",
              )}
            >
              {active && (
                <motion.span
                  layoutId="sidebar-active"
                  className="absolute inset-y-1.5 left-0 w-[3px] rounded-r-full bg-gradient-to-b from-electric to-royal shadow-[0_0_12px_var(--electric)]"
                />
              )}
              <Icon className={cn("h-4 w-4 shrink-0", active && "text-electric")} />
              <AnimatePresence initial={false}>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -4 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -4 }}
                    className="truncate"
                  >
                    {it.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          );
        })}
      </nav>

      <div className="absolute inset-x-2 bottom-3 flex flex-col gap-2">
        <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2 text-xs">
          <div className="flex items-center gap-2">
            <Activity className="h-3.5 w-3.5 text-success" />
            {!collapsed && <span className="text-muted-foreground">Systems nominal</span>}
          </div>
          {!collapsed && <span className="font-mono text-[10px] text-success">99.98%</span>}
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-white/5 bg-white/[0.02] px-2 py-2">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-glow to-electric text-[11px] font-semibold text-black">
            AK
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <div className="truncate text-[12px]">Insp. A. Krishnan</div>
              <div className="truncate text-[10px] text-muted-foreground">Bengaluru South</div>
            </div>
          )}
          {!collapsed && (
            <Bell className="ml-auto h-4 w-4 text-muted-foreground hover:text-foreground" />
          )}
        </div>
      </div>
    </motion.aside>
  );
}