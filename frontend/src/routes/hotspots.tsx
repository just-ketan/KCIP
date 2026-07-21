import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { GlassCard, Pill, SectionHeader } from "@/components/kcip/GlassCard";
import { hotspots } from "@/lib/mock-data";

export const Route = createFileRoute("/hotspots")({
  component: Hotspots,
  head: () => ({ meta: [{ title: "Hotspots · KCIP" }] }),
});

function Hotspots() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Geo-intelligence</div>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">Hotspots</h1>
          <p className="mt-1 text-sm text-muted-foreground">Live density projection across all 31 districts</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {["District", "Crime type", "Date", "Severity"].map((f) => (
            <button key={f} className="h-9 rounded-lg border border-white/5 bg-white/[0.03] px-3 text-xs text-muted-foreground hover:bg-white/[0.06]">{f} ▾</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <GlassCard className="xl:col-span-2 p-0">
          <div className="relative h-[640px] overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_center,oklch(0.2_0.04_265/.4),transparent_70%)]">
            <svg viewBox="0 0 500 500" className="absolute inset-0 h-full w-full">
              <defs>
                <radialGradient id="ka2" cx="50%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="oklch(0.72 0.18 250 / 0.15)" />
                  <stop offset="100%" stopColor="transparent" />
                </radialGradient>
              </defs>
              <path d="M120,90 Q180,60 240,90 T360,110 Q410,150 400,220 T380,340 Q340,420 260,430 T140,410 Q80,360 90,280 T120,90 Z" fill="url(#ka2)" stroke="oklch(0.72 0.18 250 / 0.35)" strokeWidth="1.2" />
              {[...Array(11)].map((_, i) => (<line key={i} x1={0} y1={i * 50} x2={500} y2={i * 50} stroke="oklch(1 0 0 / 0.03)" />))}
              {[...Array(11)].map((_, i) => (<line key={i} x1={i * 50} y1={0} x2={i * 50} y2={500} stroke="oklch(1 0 0 / 0.03)" />))}
            </svg>
            {hotspots.map((h, i) => {
              const x = ((h.lng - 74.5) / 4) * 100;
              const y = 100 - ((h.lat - 11.5) / 6.5) * 100;
              const size = 12 + h.intensity * 34;
              return (
                <motion.div key={h.id} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }} className="group absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
                  <span className="animate-pulse-ring absolute inset-0 rounded-full" style={{ background: "var(--electric)", width: size, height: size, filter: "blur(3px)" }} />
                  <span className="relative block rounded-full ring-2 ring-white/20" style={{ width: size, height: size, background: `radial-gradient(circle, var(--electric), var(--royal))`, boxShadow: `0 0 ${30 + h.intensity * 40}px var(--electric)` }} />
                  <div className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/10 bg-black/85 px-2.5 py-1.5 text-[11px] opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                    <div className="font-medium">{h.city}</div>
                    <div className="text-muted-foreground">{h.cases} cases · {h.crimeType}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </GlassCard>

        <GlassCard>
          <SectionHeader title="Top districts" subtitle="Ranked by 30-day intensity" />
          <div className="space-y-2">
            {hotspots.map((h, i) => (
              <motion.div key={h.id} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }} className="rounded-xl border border-white/5 bg-white/[0.02] p-3 hover:bg-white/[0.04]">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">{h.city}</div>
                    <div className="text-[11px] text-muted-foreground">{h.crimeType}</div>
                  </div>
                  <Pill className="bg-electric/10 text-electric ring-1 ring-electric/20">{h.cases}</Pill>
                </div>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/5">
                  <div className="h-full rounded-full bg-gradient-to-r from-electric to-royal" style={{ width: `${h.intensity * 100}%` }} />
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}