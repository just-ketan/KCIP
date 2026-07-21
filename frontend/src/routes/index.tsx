import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Activity, ArrowDownRight, ArrowUpRight, Fingerprint, Radar, ShieldAlert, Sparkles,
} from "lucide-react";
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { GlassCard, SectionHeader, Pill } from "@/components/kcip/GlassCard";
import { AnimatedCounter } from "@/components/kcip/AnimatedCounter";
import { crimeTrend, firs, hotspots, kpis, notifications, severityBg, timeline } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  component: Dashboard,
});

function Dashboard() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      {/* Hero */}
      <GlassCard hover={false} className="overflow-hidden p-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
              <span className="inline-flex h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
              Command deck · Bengaluru South Zone
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-3 bg-gradient-to-br from-white via-white to-white/60 bg-clip-text text-3xl font-semibold tracking-tight text-transparent md:text-4xl"
            >
              Good evening, Inspector Krishnan.
            </motion.h1>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              14 new intelligence signals since your last visit. AI correlator has flagged
              <span className="text-warning"> 3 high-severity patterns </span>
              worth reviewing.
            </p>
          </div>
          <div className="flex items-center gap-6 text-right">
            <Metric label="System health" value="99.98%" tone="success" />
            <Metric label="Last sync" value="12s ago" />
            <Metric label="Nodes online" value="184 / 186" />
          </div>
        </div>
      </GlassCard>

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        {kpis.map((k, i) => (
          <motion.div
            key={k.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
          >
            <GlassCard className="p-5">
              <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                {k.label}
              </div>
              <div className="mt-3 flex items-end justify-between">
                <div className="font-mono text-3xl font-semibold tracking-tight">
                  <AnimatedCounter value={k.value} suffix={k.unit} />
                </div>
                <Pill
                  className={
                    k.delta >= 0
                      ? "bg-success/10 text-success ring-1 ring-success/20"
                      : "bg-danger/10 text-danger ring-1 ring-danger/20"
                  }
                >
                  {k.delta >= 0 ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  {Math.abs(k.delta)}
                </Pill>
              </div>
              <div className="mt-4 h-8">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={Array.from({ length: 14 }, (_, x) => ({ x, v: 30 + Math.sin(x / 2 + i) * 12 + Math.random() * 10 }))}>
                    <defs>
                      <linearGradient id={`sp${i}`} x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="var(--electric)" stopOpacity={0.7} />
                        <stop offset="100%" stopColor="var(--electric)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="v" stroke="var(--electric)" strokeWidth={1.5} fill={`url(#sp${i})`} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        {/* Trend chart */}
        <GlassCard className="xl:col-span-2">
          <SectionHeader
            title="Crime Signal — 12 month"
            subtitle="Reported vs solved vs AI-forecasted volume"
            action={
              <div className="flex items-center gap-2">
                <Pill className="bg-electric/10 text-electric ring-1 ring-electric/20">Reported</Pill>
                <Pill className="bg-success/10 text-success ring-1 ring-success/20">Solved</Pill>
                <Pill className="bg-royal/10 text-[oklch(0.78_0.16_295)] ring-1 ring-royal/20">Forecast</Pill>
              </div>
            }
          />
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={crimeTrend}>
                <defs>
                  <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="var(--electric)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--electric)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="g2" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="var(--success)" stopOpacity={0.28} />
                    <stop offset="100%" stopColor="var(--success)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="oklch(1 0 0 / 0.05)" vertical={false} />
                <XAxis dataKey="month" stroke="oklch(0.68 0.03 258)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="oklch(0.68 0.03 258)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "oklch(0.14 0.03 265 / 0.95)",
                    border: "1px solid oklch(1 0 0 / 0.08)",
                    borderRadius: 12,
                    fontSize: 12,
                  }}
                />
                <Area type="monotone" dataKey="reported" stroke="var(--electric)" strokeWidth={2} fill="url(#g1)" />
                <Area type="monotone" dataKey="solved" stroke="var(--success)" strokeWidth={2} fill="url(#g2)" />
                <Area type="monotone" dataKey="predicted" stroke="var(--royal)" strokeWidth={1.5} strokeDasharray="4 4" fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Signals */}
        <GlassCard>
          <SectionHeader title="Live Signals" subtitle="Real-time intelligence stream" />
          <div className="space-y-2">
            {notifications.map((n, i) => (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3 hover:bg-white/[0.04]"
              >
                <div className="mt-1">
                  <div className="relative">
                    <span className="block h-2 w-2 rounded-full bg-electric shadow-[0_0_10px_var(--electric)]" />
                    <span className="animate-pulse-ring absolute inset-0 rounded-full bg-electric/40" />
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm">{n.title}</div>
                  <div className="mt-0.5 text-[11px] text-muted-foreground">{n.time}</div>
                </div>
                <Pill className={severityBg(n.severity)}>{n.severity}</Pill>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        {/* Karnataka hotspots (schematic) */}
        <GlassCard className="xl:col-span-2">
          <SectionHeader
            title="Karnataka Threat Map"
            subtitle="Live density and signal intensity across districts"
            action={<Pill className="bg-white/5 text-muted-foreground ring-1 ring-white/10">Realtime</Pill>}
          />
          <div className="relative h-[420px] overflow-hidden rounded-xl border border-white/5 bg-[radial-gradient(ellipse_at_top,oklch(0.22_0.04_265/.5),transparent_60%)]">
            <svg viewBox="0 0 500 500" className="absolute inset-0 h-full w-full">
              <defs>
                <radialGradient id="ka" cx="50%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="oklch(0.72 0.18 250 / 0.15)" />
                  <stop offset="100%" stopColor="transparent" />
                </radialGradient>
              </defs>
              <path
                d="M120,90 Q180,60 240,90 T360,110 Q410,150 400,220 T380,340 Q340,420 260,430 T140,410 Q80,360 90,280 T120,90 Z"
                fill="url(#ka)"
                stroke="oklch(0.72 0.18 250 / 0.35)"
                strokeWidth="1.2"
              />
              {[...Array(9)].map((_, i) => (
                <line key={i} x1={0} y1={i * 60} x2={500} y2={i * 60} stroke="oklch(1 0 0 / 0.03)" />
              ))}
            </svg>
            {hotspots.map((h, i) => {
              const x = ((h.lng - 74.5) / 4) * 100;
              const y = 100 - ((h.lat - 11.5) / 6.5) * 100;
              const size = 8 + h.intensity * 22;
              return (
                <motion.div
                  key={h.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.05, type: "spring" }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${x}%`, top: `${y}%` }}
                >
                  <div className="group relative">
                    <span
                      className="animate-pulse-ring absolute inset-0 rounded-full"
                      style={{ background: "var(--electric)", width: size, height: size, filter: "blur(2px)" }}
                    />
                    <span
                      className="relative block rounded-full ring-2 ring-white/20"
                      style={{
                        width: size,
                        height: size,
                        background: `radial-gradient(circle, var(--electric), var(--royal))`,
                        boxShadow: `0 0 ${20 + h.intensity * 30}px var(--electric)`,
                      }}
                    />
                    <div className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-black/80 px-2 py-1 text-[10px] opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                      <span className="font-medium">{h.city}</span>
                      <span className="ml-2 text-muted-foreground">{h.cases} · {h.crimeType}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </GlassCard>

        {/* Recent Timeline */}
        <GlassCard>
          <SectionHeader title="Case Timeline" subtitle="OP-2143 · Yeshwanthpur Burglary Cluster" />
          <div className="relative pl-4">
            <div className="absolute inset-y-0 left-1 w-px bg-gradient-to-b from-electric via-white/10 to-transparent" />
            {timeline.slice(0, 5).map((e, i) => (
              <motion.div
                key={e.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.06 }}
                className="relative mb-4"
              >
                <span className="absolute -left-[11px] top-1 h-2 w-2 rounded-full bg-electric shadow-[0_0_10px_var(--electric)]" />
                <div className="flex items-center justify-between">
                  <div className="text-xs font-medium">{e.title}</div>
                  <span className="font-mono text-[10px] text-muted-foreground">{e.time}</span>
                </div>
                <div className="mt-0.5 text-[11px] text-muted-foreground">{e.actor}</div>
                <div className="mt-1 text-xs text-foreground/70">{e.detail}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Priority FIRs */}
      <GlassCard>
        <SectionHeader
          title="Priority FIRs — awaiting triage"
          subtitle="AI-ranked by severity, novelty and network exposure"
          action={<Pill className="bg-electric/10 text-electric ring-1 ring-electric/20"><Sparkles className="h-3 w-3" /> AI-ranked</Pill>}
        />
        <div className="overflow-hidden rounded-xl border border-white/5">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02] text-left text-[10px] uppercase tracking-wider text-muted-foreground">
                <th className="px-4 py-3">FIR</th>
                <th className="px-4 py-3">Crime</th>
                <th className="px-4 py-3">District</th>
                <th className="px-4 py-3">Officer</th>
                <th className="px-4 py-3">Severity</th>
                <th className="px-4 py-3 text-right">AI conf.</th>
              </tr>
            </thead>
            <tbody>
              {firs.slice(0, 6).map((f) => (
                <tr key={f.id} className="border-b border-white/[0.04] transition-colors hover:bg-white/[0.02]">
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{f.number}</td>
                  <td className="px-4 py-3">
                    <div className="font-medium">{f.crimeType}</div>
                    <div className="text-[11px] text-muted-foreground truncate max-w-[280px]">{f.title}</div>
                  </td>
                  <td className="px-4 py-3 text-xs">{f.district}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{f.officer}</td>
                  <td className="px-4 py-3"><Pill className={severityBg(f.severity)}>{f.severity}</Pill></td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-white/5">
                        <div className="h-full rounded-full bg-gradient-to-r from-electric to-cyan-glow" style={{ width: `${f.aiConfidence}%` }} />
                      </div>
                      <span className="font-mono text-xs">{f.aiConfidence}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}

function Metric({ label, value, tone }: { label: string; value: string; tone?: "success" }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{label}</div>
      <div className={`mt-1 font-mono text-sm ${tone === "success" ? "text-success" : "text-foreground"}`}>{value}</div>
    </div>
  );
}
