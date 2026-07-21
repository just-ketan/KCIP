import { Bell, Command, Mic, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function TopBar() {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const i = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(i);
  }, []);
  const t = time.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const d = time.toLocaleDateString("en-GB", { weekday: "short", day: "2-digit", month: "short" });

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-white/5 bg-background/40 px-4 backdrop-blur-2xl">
      <div className="relative flex flex-1 items-center">
        <Search className="pointer-events-none absolute left-3 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          placeholder='Ask KCIP: "Show all burglary FIRs involving repeat offenders within 5 km"'
          className="h-10 w-full rounded-xl border border-white/5 bg-white/[0.03] pl-9 pr-28 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-electric/40 focus:bg-white/[0.05] focus:ring-2 focus:ring-electric/20"
        />
        <div className="absolute right-2 flex items-center gap-1">
          <button className="flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted-foreground hover:bg-white/5 hover:text-foreground">
            <Mic className="h-3.5 w-3.5" />
            Voice
          </button>
          <kbd className="flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            <Command className="h-3 w-3" />K
          </kbd>
        </div>
      </div>

      <div className="hidden items-center gap-3 md:flex">
        <div className="flex flex-col items-end leading-tight">
          <span className="font-mono text-[13px] tabular-nums">{t}</span>
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{d} · IST</span>
        </div>
        <div className="h-8 w-px bg-white/5" />
        <button className="relative rounded-lg p-2 hover:bg-white/5">
          <Bell className="h-4 w-4 text-muted-foreground" />
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-danger shadow-[0_0_8px_var(--danger)]"
          />
        </button>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-cyan-glow to-electric text-[11px] font-semibold text-black">
          AK
        </div>
      </div>
    </header>
  );
}