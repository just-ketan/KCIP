import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Download, FileBarChart, FileText, MapPin } from "lucide-react";
import { GlassCard, Pill, SectionHeader } from "@/components/kcip/GlassCard";

export const Route = createFileRoute("/reports")({
  component: Reports,
  head: () => ({ meta: [{ title: "Reports · KCIP" }] }),
});

const templates = [
  { icon: FileText, name: "Case Summary Report", desc: "Auto-generated executive brief for an active investigation.", tag: "PDF · 6 pages" },
  { icon: FileBarChart, name: "Crime Trend Report", desc: "Monthly trend + AI forecast with confidence intervals.", tag: "PDF · 14 pages" },
  { icon: MapPin, name: "District Report", desc: "Comparative analysis across all Karnataka districts.", tag: "PDF · 24 pages" },
];

const recent = [
  { name: "OP-2143 — Yeshwanthpur Burglary Cluster.pdf", by: "Insp. A. Krishnan", when: "2h ago" },
  { name: "Bengaluru Urban — Monthly Trends.pdf", by: "ACP R. Iyer", when: "yesterday" },
  { name: "Statewide Cyber Fraud Advisory.pdf", by: "DCP K. Reddy", when: "3d ago" },
];

function Reports() {
  return (
    <div className="mx-auto max-w-[1400px] space-y-6">
      <div>
        <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Publishing</div>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">Reports</h1>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {templates.map((t, i) => (
          <motion.div key={t.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <GlassCard>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-electric/20 to-royal/20 text-electric">
                <t.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-medium">{t.name}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{t.desc}</p>
              <div className="mt-4 flex items-center justify-between">
                <Pill className="bg-white/5 text-muted-foreground ring-1 ring-white/10">{t.tag}</Pill>
                <button className="inline-flex items-center gap-1.5 rounded-lg border border-electric/20 bg-electric/10 px-3 py-1.5 text-xs text-electric hover:bg-electric/15">
                  <Download className="h-3.5 w-3.5" /> Generate
                </button>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <GlassCard>
        <SectionHeader title="Recent exports" />
        <div className="divide-y divide-white/5">
          {recent.map((r) => (
            <div key={r.name} className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <div>
                  <div className="text-sm">{r.name}</div>
                  <div className="text-[11px] text-muted-foreground">{r.by} · {r.when}</div>
                </div>
              </div>
              <button className="rounded-lg border border-white/5 bg-white/[0.03] p-2 hover:bg-white/[0.06]"><Download className="h-4 w-4" /></button>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}