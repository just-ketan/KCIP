import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Filter, Plus, Search, Star, Users } from "lucide-react";
import { GlassCard, Pill, SectionHeader } from "@/components/kcip/GlassCard";
import { investigations, severityBg } from "@/lib/mock-data";

export const Route = createFileRoute("/investigations")({
  component: InvestigationsPage,
  head: () => ({ meta: [{ title: "Investigations · KCIP" }] }),
});

function InvestigationsPage() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Operations</div>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">Investigations</h1>
          <p className="mt-1 text-sm text-muted-foreground">14 active ops · 3 escalated in last 24h</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input placeholder="Search ops, tags, officers" className="h-9 w-64 rounded-lg border border-white/5 bg-white/[0.03] pl-8 pr-3 text-xs outline-none focus:border-electric/40" />
          </div>
          <button className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/5 bg-white/[0.03] px-3 text-xs hover:bg-white/[0.06]"><Filter className="h-3.5 w-3.5" /> Filters</button>
          <button className="inline-flex h-9 items-center gap-2 rounded-lg bg-gradient-to-r from-electric to-royal px-3 text-xs font-medium text-white shadow-[0_0_20px_-8px_var(--electric)]"><Plus className="h-3.5 w-3.5" /> New operation</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {investigations.map((inv, i) => (
          <motion.div key={inv.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
            <GlassCard>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-muted-foreground">{inv.code}</span>
                  <Pill className={severityBg(inv.priority)}>{inv.priority}</Pill>
                </div>
                <Star className="h-3.5 w-3.5 text-muted-foreground hover:text-warning" />
              </div>
              <h3 className="mt-2 text-[15px] font-medium leading-tight">{inv.title}</h3>
              <div className="mt-1 text-xs text-muted-foreground">Lead · {inv.lead}</div>

              <div className="mt-4">
                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>Progress</span><span className="font-mono">{inv.progress}%</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${inv.progress}%` }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="h-full rounded-full bg-gradient-to-r from-electric via-cyan-glow to-royal"
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {inv.tags.map((t) => (
                  <span key={t} className="rounded-md border border-white/5 bg-white/[0.03] px-1.5 py-0.5 text-[10px] text-muted-foreground">#{t}</span>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3 text-[11px] text-muted-foreground">
                <div className="flex items-center gap-3">
                  <span>{inv.linkedFirs} FIRs</span>
                  <span className="inline-flex items-center gap-1"><Users className="h-3 w-3" /> {inv.suspects}</span>
                </div>
                <span>{inv.updated}</span>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}