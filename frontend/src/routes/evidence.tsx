import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { FileImage, FileText, FileVideo, Fingerprint, Lock } from "lucide-react";
import { GlassCard, Pill, SectionHeader } from "@/components/kcip/GlassCard";

export const Route = createFileRoute("/evidence")({
  component: Evidence,
  head: () => ({ meta: [{ title: "Evidence · KCIP" }] }),
});

const items = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  name: ["CCTV_westgate_0342.mp4", "print_lift_A12.png", "witness_stmt_04.pdf", "phone_dump_KA05.tar", "forensic_report_ac.pdf"][i % 5],
  kind: (["video", "image", "doc", "data", "doc"] as const)[i % 5],
  size: `${(2 + Math.random() * 240).toFixed(1)} MB`,
  hash: Math.random().toString(16).slice(2, 10) + Math.random().toString(16).slice(2, 10),
  officer: ["Insp. S. Gowda", "ACP R. Iyer", "SI P. Naidu"][i % 3],
  chain: true,
  date: `2026-07-${String(1 + (i % 20)).padStart(2, "0")}`,
}));

const kindIcon = { video: FileVideo, image: FileImage, doc: FileText, data: Fingerprint } as const;

function Evidence() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <div>
        <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Vault</div>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">Evidence Repository</h1>
        <p className="mt-1 text-sm text-muted-foreground">5,942 items · chain-of-custody sealed</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {items.map((it, i) => {
          const Icon = kindIcon[it.kind];
          return (
            <motion.div key={it.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
              <GlassCard>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/5 bg-white/[0.03] text-electric">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium">{it.name}</div>
                    <div className="text-[11px] text-muted-foreground">{it.officer} · {it.date}</div>
                  </div>
                  <Pill className="bg-success/10 text-success ring-1 ring-success/20"><Lock className="h-3 w-3" /> sealed</Pill>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-[11px]">
                  <Field label="Size" value={it.size} />
                  <Field label="Kind" value={it.kind} />
                  <Field label="Custody" value="verified" tone="success" />
                </div>
                <div className="mt-3 rounded-lg border border-white/5 bg-black/40 px-2.5 py-1.5 font-mono text-[10px] text-muted-foreground">
                  sha256:{it.hash}…
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function Field({ label, value, tone }: { label: string; value: string; tone?: "success" }) {
  return (
    <div className="rounded-lg border border-white/5 bg-white/[0.02] p-2">
      <div className="text-[9px] uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className={`mt-0.5 text-xs capitalize ${tone === "success" ? "text-success" : ""}`}>{value}</div>
    </div>
  );
}