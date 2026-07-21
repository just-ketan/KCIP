import { createFileRoute } from "@tanstack/react-router";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart,
  Pie, PieChart, PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { GlassCard, SectionHeader, Pill } from "@/components/kcip/GlassCard";
import { ageDist, crimeTrend, districtCompare, weaponUse } from "@/lib/mock-data";

export const Route = createFileRoute("/analytics")({
  component: Analytics,
  head: () => ({ meta: [{ title: "Crime Analytics · KCIP" }] }),
});

const colors = ["var(--electric)", "var(--cyan-glow)", "var(--royal)", "var(--success)", "var(--warning)"];
const tooltip = { background: "oklch(0.14 0.03 265 / 0.95)", border: "1px solid oklch(1 0 0 / 0.08)", borderRadius: 12, fontSize: 12 } as const;

function Analytics() {
  const forecast = crimeTrend.map((d, i) => ({ ...d, confidence: 80 + Math.sin(i) * 8 + 4 }));

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <div>
        <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Insights</div>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">Crime Analytics</h1>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <GlassCard className="xl:col-span-2">
          <SectionHeader title="Trend Forecast" subtitle="AI prediction confidence overlay" action={<Pill className="bg-royal/10 text-[oklch(0.82_0.16_295)] ring-1 ring-royal/20">± 4.2%</Pill>} />
          <div className="h-80">
            <ResponsiveContainer>
              <AreaChart data={forecast}>
                <defs>
                  <linearGradient id="fa" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="var(--electric)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--electric)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="oklch(1 0 0 / 0.05)" vertical={false} />
                <XAxis dataKey="month" stroke="oklch(0.68 0.03 258)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="oklch(0.68 0.03 258)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltip} />
                <Area dataKey="reported" stroke="var(--electric)" strokeWidth={2} fill="url(#fa)" />
                <Line dataKey="predicted" stroke="var(--royal)" strokeWidth={2} strokeDasharray="5 4" dot={false} />
                <Line dataKey="confidence" stroke="var(--cyan-glow)" strokeWidth={1.5} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <SectionHeader title="Age Distribution" subtitle="Offenders — last 90 days" />
          <div className="h-80">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={ageDist} innerRadius={62} outerRadius={100} dataKey="value" stroke="none" paddingAngle={2}>
                  {ageDist.map((_, i) => <Cell key={i} fill={colors[i % colors.length]} />)}
                </Pie>
                <Tooltip contentStyle={tooltip} />
                <Legend wrapperStyle={{ fontSize: 11, color: "oklch(0.68 0.03 258)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="xl:col-span-2">
          <SectionHeader title="District Comparison" subtitle="Cases vs arrests" />
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={districtCompare}>
                <CartesianGrid stroke="oklch(1 0 0 / 0.05)" vertical={false} />
                <XAxis dataKey="district" stroke="oklch(0.68 0.03 258)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="oklch(0.68 0.03 258)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltip} />
                <Bar dataKey="cases" fill="var(--electric)" radius={[6, 6, 0, 0]} />
                <Bar dataKey="arrests" fill="var(--royal)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <SectionHeader title="Weapon Usage" subtitle="Statewide breakdown" />
          <div className="h-72">
            <ResponsiveContainer>
              <RadarChart data={weaponUse}>
                <PolarGrid stroke="oklch(1 0 0 / 0.08)" />
                <PolarAngleAxis dataKey="name" stroke="oklch(0.68 0.03 258)" fontSize={11} />
                <Radar dataKey="v" stroke="var(--cyan-glow)" fill="var(--cyan-glow)" fillOpacity={0.25} />
                <Tooltip contentStyle={tooltip} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}