import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown, Filter, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard, Pill, SectionHeader } from "@/components/kcip/GlassCard";
import { firs, severityBg } from "@/lib/mock-data";

export const Route = createFileRoute("/fir-explorer")({
  component: FIRExplorer,
  head: () => ({ meta: [{ title: "FIR Explorer · KCIP" }] }),
});

function FIRExplorer() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);

  const rows = useMemo(
    () =>
      firs.filter((f) =>
        (f.title + f.district + f.crimeType + f.number).toLowerCase().includes(q.toLowerCase()),
      ),
    [q],
  );

  return (
    <div className="mx-auto max-w-[1600px] space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Records</div>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">FIR Explorer</h1>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search FIRs" className="h-9 w-72 rounded-lg border border-white/5 bg-white/[0.03] pl-8 pr-3 text-xs outline-none focus:border-electric/40" />
          </div>
          <button className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/5 bg-white/[0.03] px-3 text-xs hover:bg-white/[0.06]"><Filter className="h-3.5 w-3.5" /> Advanced</button>
        </div>
      </div>

      <GlassCard hover={false} className="p-0">
        <div className="max-h-[70vh] overflow-auto rounded-2xl">
          <table className="w-full text-sm">
            <thead className="sticky top-0 z-10 bg-[oklch(0.14_0.03_265/.85)] backdrop-blur">
              <tr className="text-left text-[10px] uppercase tracking-wider text-muted-foreground">
                {["FIR #","Title","District","Crime","Status","Severity","Officer","Filed",""].map((h) => (
                  <th key={h} className="px-4 py-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((f) => (
                <>
                  <tr key={f.id} className="border-t border-white/[0.04] transition-colors hover:bg-white/[0.02]">
                    <td className="px-4 py-3 font-mono text-[11px] text-muted-foreground">{f.number}</td>
                    <td className="px-4 py-3">
                      <div className="max-w-[260px] truncate">{f.title}</div>
                    </td>
                    <td className="px-4 py-3 text-xs">{f.district}</td>
                    <td className="px-4 py-3 text-xs">{f.crimeType}</td>
                    <td className="px-4 py-3"><Pill className="bg-white/5 text-foreground ring-1 ring-white/10 capitalize">{f.status}</Pill></td>
                    <td className="px-4 py-3"><Pill className={severityBg(f.severity)}>{f.severity}</Pill></td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{f.officer}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{new Date(f.filedAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => setOpen(open === f.id ? null : f.id)} className="rounded-md p-1 hover:bg-white/5">
                        <ChevronDown className={`h-4 w-4 transition-transform ${open === f.id ? "rotate-180" : ""}`} />
                      </button>
                    </td>
                  </tr>
                  <AnimatePresence>
                    {open === f.id && (
                      <motion.tr
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <td colSpan={9} className="bg-white/[0.02] px-4 py-4">
                          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                            <div className="md:col-span-2">
                              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">AI Summary</div>
                              <p className="mt-1 text-xs text-foreground/80">{f.summary}</p>
                            </div>
                            <div className="space-y-2 text-xs">
                              <div className="flex justify-between"><span className="text-muted-foreground">Station</span><span>{f.station}</span></div>
                              <div className="flex justify-between"><span className="text-muted-foreground">Suspects</span><span>{f.suspects}</span></div>
                              <div className="flex justify-between"><span className="text-muted-foreground">Evidence items</span><span>{f.evidence}</span></div>
                              <div className="flex justify-between"><span className="text-muted-foreground">AI confidence</span><span className="font-mono text-electric">{f.aiConfidence}%</span></div>
                            </div>
                          </div>
                        </td>
                      </motion.tr>
                    )}
                  </AnimatePresence>
                </>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}