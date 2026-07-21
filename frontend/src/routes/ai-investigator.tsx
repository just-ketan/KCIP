import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowUp, Bot, Sparkles, User } from "lucide-react";
import { GlassCard, Pill } from "@/components/kcip/GlassCard";

export const Route = createFileRoute("/ai-investigator")({
  component: AIInvestigator,
  head: () => ({ meta: [{ title: "AI Investigator · KCIP" }] }),
});

type Msg = { role: "user" | "ai"; text: string };

const seed: Msg[] = [
  { role: "user", text: "Summarize OP-2143 and profile the primary suspect." },
  { role: "ai", text: "Operation-2143 links four burglary FIRs in Yeshwanthpur (Jul 09–17). A. Verma (age 31) is the primary suspect: 84% MO match with the 2024 Rajajinagar cluster, phone activity places him within 800m of two scenes, and vehicle KA-05-MH-4421 was seen leaving the perimeter at 04:12 on Jul 15. Recommend: request CDR extension and initiate cross-district watch." },
];

const suggestions = [
  "Build a timeline for OP-2143",
  "Which suspects share phone contacts?",
  "Forecast burglary trend for next 30 days",
  "Summarize evidence chain for FIR/KA/2026/10032",
];

function AIInvestigator() {
  const [msgs, setMsgs] = useState<Msg[]>(seed);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => { scrollRef.current?.scrollTo({ top: 1e9, behavior: "smooth" }); }, [msgs, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { role: "user", text }]);
    setInput("");
    setTyping(true);
    const reply = "Correlating across FIRs, CDR dumps and forensic reports… I found 3 relevant patterns and 2 candidate leads. Opening a suggested investigation dossier.";
    let i = 0;
    setMsgs((m) => [...m, { role: "ai", text: "" }]);
    const t = setInterval(() => {
      i++;
      setMsgs((m) => {
        const copy = [...m];
        copy[copy.length - 1] = { role: "ai", text: reply.slice(0, i) };
        return copy;
      });
      if (i >= reply.length) { clearInterval(t); setTyping(false); }
    }, 14);
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-8rem)] max-w-[1100px] flex-col">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Assistant</div>
          <h1 className="mt-1 flex items-center gap-2 text-2xl font-semibold tracking-tight">
            <Sparkles className="h-5 w-5 text-electric" /> AI Investigator
          </h1>
        </div>
        <Pill className="bg-electric/10 text-electric ring-1 ring-electric/20">Model · Karnataka-XI</Pill>
      </div>

      <GlassCard hover={false} className="flex flex-1 flex-col overflow-hidden p-0">
        <div ref={scrollRef} className="flex-1 space-y-5 overflow-auto p-6">
          {msgs.map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={`flex gap-3 ${m.role === "user" ? "justify-end" : ""}`}>
              {m.role === "ai" && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-electric to-royal shadow-[0_0_20px_-6px_var(--electric)]">
                  <Bot className="h-4 w-4 text-white" />
                </div>
              )}
              <div className={`max-w-[70%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${m.role === "user" ? "bg-electric/15 text-foreground ring-1 ring-electric/20" : "border border-white/5 bg-white/[0.03]"}`}>
                {m.text}
                {typing && i === msgs.length - 1 && m.role === "ai" && (
                  <span className="ml-0.5 inline-block h-3 w-1.5 animate-pulse bg-electric align-middle" />
                )}
              </div>
              {m.role === "user" && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5">
                  <User className="h-4 w-4" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="border-t border-white/5 p-4">
          <div className="mb-3 flex flex-wrap gap-1.5">
            {suggestions.map((s) => (
              <button key={s} onClick={() => send(s)} className="rounded-full border border-white/5 bg-white/[0.03] px-3 py-1 text-[11px] text-muted-foreground hover:border-electric/30 hover:text-foreground">
                {s}
              </button>
            ))}
          </div>
          <div className="relative">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send(input)}
              placeholder="Ask about an FIR, suspect, timeline, or trend…"
              className="h-12 w-full rounded-xl border border-white/5 bg-white/[0.03] pl-4 pr-14 text-sm outline-none focus:border-electric/40 focus:ring-2 focus:ring-electric/20"
            />
            <button onClick={() => send(input)} className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg bg-gradient-to-br from-electric to-royal text-white shadow-[0_0_20px_-6px_var(--electric)]">
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}