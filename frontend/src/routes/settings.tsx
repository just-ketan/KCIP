import { createFileRoute } from "@tanstack/react-router";
import { GlassCard, SectionHeader } from "@/components/kcip/GlassCard";

export const Route = createFileRoute("/settings")({
  component: Settings,
  head: () => ({ meta: [{ title: "Settings · KCIP" }] }),
});

const rows = [
  { label: "Two-factor authentication", val: "Enabled", tone: "success" },
  { label: "Session timeout", val: "20 minutes" },
  { label: "Audit log retention", val: "7 years" },
  { label: "AI Investigator model", val: "Karnataka-XI (production)" },
  { label: "Realtime FIR sync", val: "184 / 186 stations online" },
  { label: "Data classification default", val: "Restricted — Level 3" },
];

function Settings() {
  return (
    <div className="mx-auto max-w-[1000px] space-y-6">
      <div>
        <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Configuration</div>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">Settings</h1>
      </div>

      <GlassCard>
        <SectionHeader title="Security & governance" />
        <div className="divide-y divide-white/5">
          {rows.map((r) => (
            <div key={r.label} className="flex items-center justify-between py-3 text-sm">
              <span>{r.label}</span>
              <span className={r.tone === "success" ? "text-success" : "text-muted-foreground"}>{r.val}</span>
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard>
        <SectionHeader title="Profile" />
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-glow to-electric text-lg font-semibold text-black">AK</div>
          <div>
            <div className="text-base font-medium">Insp. A. Krishnan</div>
            <div className="text-xs text-muted-foreground">Bengaluru South · IPS · Since 2014</div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}