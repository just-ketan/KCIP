import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { motion } from "framer-motion";
import { useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="dark relative flex min-h-screen bg-[#05070A] text-foreground">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-[-10%] h-[520px] w-[520px] animate-float-blob rounded-full bg-electric/10 blur-3xl" />
        <div className="absolute right-[-15%] top-[30%] h-[560px] w-[560px] animate-float-blob rounded-full bg-royal/10 blur-3xl" style={{ animationDelay: "-4s" }} />
        <div className="absolute bottom-[-10%] left-[30%] h-[420px] w-[420px] animate-float-blob rounded-full bg-cyan-glow/[0.06] blur-3xl" style={{ animationDelay: "-8s" }} />
        <div className="grid-bg absolute inset-0 opacity-[0.55]" />
      </div>

      <Sidebar />
      <div className="relative flex min-w-0 flex-1 flex-col">
        <TopBar />
        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 0.61, 0.36, 1] }}
          className="relative flex-1 p-6"
        >
          {children}
        </motion.main>
      </div>
    </div>
  );
}