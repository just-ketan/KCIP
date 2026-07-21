import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Car, MapPin, PhoneCall, User, UserCheck, Users } from "lucide-react";
import { GlassCard, Pill, SectionHeader } from "@/components/kcip/GlassCard";
import { networkEdges, networkNodes } from "@/lib/mock-data";

export const Route = createFileRoute("/network")({
  component: NetworkGraph,
  head: () => ({ meta: [{ title: "Criminal Network · KCIP" }] }),
});

const typeStyle: Record<string, { color: string; icon: React.ComponentType<{ className?: string }> }> = {
  suspect: { color: "var(--danger)", icon: User },
  victim: { color: "var(--warning)", icon: UserCheck },
  witness: { color: "var(--success)", icon: Users },
  phone: { color: "var(--cyan-glow)", icon: PhoneCall },
  vehicle: { color: "var(--royal)", icon: Car },
  location: { color: "var(--electric)", icon: MapPin },
};

function NetworkGraph() {
  const [hover, setHover] = useState<string | null>(null);

  const layout = useMemo(() => {
    const R = 260;
    const cx = 400, cy = 300;
    return Object.fromEntries(
      networkNodes.map((n, i) => {
        const a = (i / networkNodes.length) * Math.PI * 2;
        return [n.id, { x: cx + Math.cos(a) * R, y: cy + Math.sin(a) * R * 0.7 }];
      }),
    );
  }, []);

  const neighbors = useMemo(() => {
    if (!hover) return new Set<string>();
    const s = new Set<string>([hover]);
    networkEdges.forEach((e) => {
      if (e.source === hover) s.add(e.target);
      if (e.target === hover) s.add(e.source);
    });
    return s;
  }, [hover]);

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <div>
        <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Graph</div>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">Criminal Network</h1>
        <p className="mt-1 text-sm text-muted-foreground">Relationship intelligence · OP-2143 · 10 entities, 10 edges</p>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-4">
        <GlassCard className="xl:col-span-3 p-0">
          <div className="relative h-[640px] overflow-hidden rounded-2xl">
            <svg viewBox="0 0 800 600" className="h-full w-full">
              {networkEdges.map((e, i) => {
                const a = layout[e.source], b = layout[e.target];
                const dim = hover && !(neighbors.has(e.source) && neighbors.has(e.target));
                return (
                  <g key={i}>
                    <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={dim ? "oklch(1 0 0 / 0.05)" : "oklch(0.72 0.18 250 / 0.4)"} strokeWidth={dim ? 0.6 : 1.2} />
                    <circle r={2} fill="var(--electric)">
                      <animateMotion dur={`${4 + (i % 3)}s`} repeatCount="indefinite" path={`M${a.x},${a.y} L${b.x},${b.y}`} />
                    </circle>
                  </g>
                );
              })}
              {networkNodes.map((n) => {
                const p = layout[n.id];
                const s = typeStyle[n.type];
                const active = !hover || neighbors.has(n.id);
                return (
                  <g key={n.id} onMouseEnter={() => setHover(n.id)} onMouseLeave={() => setHover(null)} style={{ cursor: "pointer" }}>
                    <circle cx={p.x} cy={p.y} r={28} fill="oklch(0.15 0.03 265)" stroke={s.color} strokeWidth={active ? 1.5 : 0.6} opacity={active ? 1 : 0.35} filter={active ? `drop-shadow(0 0 12px ${s.color})` : undefined} />
                    <text x={p.x} y={p.y + 48} textAnchor="middle" fontSize={10} fill="oklch(0.84 0.02 258)" opacity={active ? 1 : 0.4}>{n.label}</text>
                    <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize={9} fill={s.color} opacity={active ? 1 : 0.4} className="uppercase tracking-widest">{n.type[0]}</text>
                  </g>
                );
              })}
            </svg>
          </div>
        </GlassCard>

        <GlassCard>
          <SectionHeader title="Entities" subtitle="Colour-coded by role" />
          <div className="space-y-2">
            {Object.entries(typeStyle).map(([k, v]) => {
              const Icon = v.icon;
              const count = networkNodes.filter((n) => n.type === k).length;
              return (
                <div key={k} className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] p-2.5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-md" style={{ background: `${v.color}20`, color: v.color }}>
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-xs capitalize">{k}</span>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">{count}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-4 rounded-xl border border-electric/20 bg-electric/5 p-3">
            <div className="text-[10px] uppercase tracking-widest text-electric">AI insight</div>
            <p className="mt-1 text-xs text-foreground/80">Two suspects share a common phone contact and were geo-located in Yeshwanthpur within 40 minutes of the incident.</p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}