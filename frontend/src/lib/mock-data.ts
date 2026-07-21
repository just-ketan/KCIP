// Mock investigation data for KCIP
export type Severity = "low" | "medium" | "high" | "critical";
export type FIRStatus = "open" | "investigating" | "closed" | "cold";

export interface FIR {
  id: string;
  number: string;
  title: string;
  district: string;
  station: string;
  crimeType: string;
  status: FIRStatus;
  severity: Severity;
  filedAt: string;
  officer: string;
  suspects: number;
  evidence: number;
  aiConfidence: number;
  lat: number;
  lng: number;
  summary: string;
}

export interface Investigation {
  id: string;
  code: string;
  title: string;
  lead: string;
  status: "active" | "pending" | "closed";
  priority: Severity;
  progress: number;
  updated: string;
  linkedFirs: number;
  suspects: number;
  tags: string[];
}

export interface Hotspot {
  id: string;
  city: string;
  district: string;
  lat: number;
  lng: number;
  intensity: number;
  crimeType: string;
  cases: number;
}

export interface TimelineEvent {
  id: string;
  time: string;
  title: string;
  actor: string;
  type: "fir" | "evidence" | "arrest" | "court" | "note" | "forensic";
  detail: string;
}

const districts = [
  "Bengaluru Urban", "Mysuru", "Mangaluru", "Hubballi", "Belagavi",
  "Kalaburagi", "Ballari", "Tumakuru", "Shivamogga", "Udupi",
];

const crimeTypes = [
  "Burglary", "Robbery", "Cyber Fraud", "Assault", "Vehicle Theft",
  "Narcotics", "Homicide", "Kidnapping", "Financial Fraud", "Arson",
];

const officers = [
  "IPS A. Krishnan", "DySP M. Rao", "Insp. S. Gowda", "ACP R. Iyer",
  "SI P. Naidu", "Insp. V. Shetty", "DCP K. Reddy", "SP N. Bhat",
];

const rng = (seed: number) => {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
};

const rand = rng(42);
const pick = <T,>(a: T[]) => a[Math.floor(rand() * a.length)];

export const firs: FIR[] = Array.from({ length: 84 }, (_, i) => {
  const dist = pick(districts);
  const type = pick(crimeTypes);
  const sev: Severity = (["low", "medium", "high", "critical"] as const)[Math.floor(rand() * 4)];
  const st: FIRStatus = (["open", "investigating", "closed", "cold"] as const)[Math.floor(rand() * 4)];
  return {
    id: `fir-${i + 1}`,
    number: `FIR/KA/${2026}/${String(10032 + i).padStart(5, "0")}`,
    title: `${type} at ${dist} sector ${Math.floor(rand() * 42) + 1}`,
    district: dist,
    station: `${dist} P.S. ${Math.floor(rand() * 6) + 1}`,
    crimeType: type,
    status: st,
    severity: sev,
    filedAt: new Date(Date.now() - Math.floor(rand() * 60) * 86400000).toISOString(),
    officer: pick(officers),
    suspects: Math.floor(rand() * 6),
    evidence: Math.floor(rand() * 18),
    aiConfidence: Math.floor(60 + rand() * 39),
    lat: 12.2 + rand() * 3.6,
    lng: 74.8 + rand() * 3.4,
    summary:
      "Suspect(s) forcibly entered the premises during pre-dawn hours. CCTV recovered from adjacent commercial unit; suspected repeat-offender modus operandi flagged by AI correlator.",
  };
});

export const investigations: Investigation[] = Array.from({ length: 14 }, (_, i) => ({
  id: `inv-${i + 1}`,
  code: `OP-${String(2140 + i).padStart(4, "0")}`,
  title: pick([
    "Operation Nightowl", "Silent Ledger", "Whitecollar Ring",
    "Cobra Traffic", "Eastwind Cyber", "Ashline Narcotics",
    "Ironclad Recovery", "Bluewave Kidnap", "Redwing Homicide",
  ]) + ` — ${pick(districts)}`,
  lead: pick(officers),
  status: (["active", "pending", "closed"] as const)[Math.floor(rand() * 3)],
  priority: (["low", "medium", "high", "critical"] as const)[Math.floor(rand() * 4)],
  progress: Math.floor(rand() * 100),
  updated: `${Math.floor(rand() * 12) + 1}h ago`,
  linkedFirs: Math.floor(rand() * 24) + 1,
  suspects: Math.floor(rand() * 12) + 1,
  tags: ["repeat-offender", "cross-district", "cctv", "financial", "narco"].slice(0, Math.floor(rand() * 3) + 1),
}));

export const hotspots: Hotspot[] = [
  { id: "h1", city: "Bengaluru", district: "Bengaluru Urban", lat: 12.9716, lng: 77.5946, intensity: 0.95, crimeType: "Cyber Fraud", cases: 412 },
  { id: "h2", city: "Mysuru", district: "Mysuru", lat: 12.2958, lng: 76.6394, intensity: 0.62, crimeType: "Burglary", cases: 138 },
  { id: "h3", city: "Mangaluru", district: "Mangaluru", lat: 12.9141, lng: 74.856, intensity: 0.71, crimeType: "Narcotics", cases: 176 },
  { id: "h4", city: "Hubballi", district: "Hubballi", lat: 15.3647, lng: 75.124, intensity: 0.58, crimeType: "Vehicle Theft", cases: 121 },
  { id: "h5", city: "Belagavi", district: "Belagavi", lat: 15.8497, lng: 74.4977, intensity: 0.49, crimeType: "Assault", cases: 92 },
  { id: "h6", city: "Kalaburagi", district: "Kalaburagi", lat: 17.3297, lng: 76.8343, intensity: 0.44, crimeType: "Robbery", cases: 78 },
  { id: "h7", city: "Ballari", district: "Ballari", lat: 15.1394, lng: 76.9214, intensity: 0.38, crimeType: "Financial Fraud", cases: 66 },
  { id: "h8", city: "Tumakuru", district: "Tumakuru", lat: 13.3379, lng: 77.101, intensity: 0.33, crimeType: "Kidnapping", cases: 54 },
  { id: "h9", city: "Shivamogga", district: "Shivamogga", lat: 13.9299, lng: 75.5681, intensity: 0.29, crimeType: "Arson", cases: 41 },
  { id: "h10", city: "Udupi", district: "Udupi", lat: 13.3409, lng: 74.7421, intensity: 0.26, crimeType: "Homicide", cases: 22 },
];

export const crimeTrend = Array.from({ length: 12 }, (_, i) => ({
  month: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i],
  reported: 800 + Math.floor(Math.sin(i / 2) * 120 + rand() * 220),
  solved: 500 + Math.floor(Math.cos(i / 3) * 100 + rand() * 160),
  predicted: 780 + Math.floor(Math.sin(i / 2 + 0.4) * 130 + rand() * 200),
}));

export const districtCompare = districts.slice(0, 7).map((d) => ({
  district: d.split(" ")[0],
  cases: 200 + Math.floor(rand() * 900),
  arrests: 100 + Math.floor(rand() * 600),
}));

export const ageDist = [
  { name: "18-24", value: 22 },
  { name: "25-34", value: 38 },
  { name: "35-44", value: 21 },
  { name: "45-54", value: 12 },
  { name: "55+", value: 7 },
];

export const weaponUse = [
  { name: "Firearm", v: 14 },
  { name: "Blade", v: 29 },
  { name: "Blunt", v: 18 },
  { name: "Chemical", v: 6 },
  { name: "None", v: 33 },
];

export const timeline: TimelineEvent[] = [
  { id: "t1", time: "07:12", title: "FIR filed at Bengaluru South P.S.", actor: "SI P. Naidu", type: "fir", detail: "Complainant reported forced entry between 03:00–05:00." },
  { id: "t2", time: "08:44", title: "Forensic team dispatched", actor: "Forensics Unit 3", type: "forensic", detail: "Fingerprint lift, blood trace analysis, GSR swabs collected." },
  { id: "t3", time: "11:20", title: "CCTV recovered from 3 adjacent units", actor: "Insp. S. Gowda", type: "evidence", detail: "42 hours of footage secured; AI correlator running plate & gait analysis." },
  { id: "t4", time: "14:05", title: "Suspect profile match", actor: "AI Investigator", type: "note", detail: "84% confidence match to prior offender in Yeshwanthpur burglary cluster." },
  { id: "t5", time: "17:38", title: "Arrest — suspect A. Verma", actor: "ACP R. Iyer", type: "arrest", detail: "Recovered stolen items and matching footwear impressions." },
  { id: "t6", time: "21:10", title: "Remand order granted", actor: "JMFC-VII", type: "court", detail: "14-day judicial custody granted; forensic transfer approved." },
];

export const kpis = [
  { label: "Today's FIRs", value: 148, delta: +12, unit: "" },
  { label: "Active Cases", value: 1284, delta: -3, unit: "" },
  { label: "Repeat Offenders", value: 372, delta: +8, unit: "" },
  { label: "Evidence Uploaded", value: 5942, delta: +214, unit: "" },
  { label: "Prediction Confidence", value: 92, delta: +1, unit: "%" },
  { label: "Crime Index", value: 63, delta: -2, unit: "" },
];

export const notifications = [
  { id: "n1", title: "AI flagged repeat MO in Mysuru", time: "2m ago", severity: "high" as Severity },
  { id: "n2", title: "Evidence upload completed", time: "12m ago", severity: "low" as Severity },
  { id: "n3", title: "New FIR — Cyber Fraud, Bengaluru", time: "24m ago", severity: "medium" as Severity },
  { id: "n4", title: "Court order received — OP-2143", time: "1h ago", severity: "medium" as Severity },
];

// Network graph nodes/edges
export const networkNodes = [
  { id: "s1", type: "suspect", label: "A. Verma" },
  { id: "s2", type: "suspect", label: "R. Khan" },
  { id: "s3", type: "suspect", label: "M. Iqbal" },
  { id: "v1", type: "victim", label: "Jyothi S." },
  { id: "w1", type: "witness", label: "P. Rao" },
  { id: "p1", type: "phone", label: "+91 98••••4412" },
  { id: "p2", type: "phone", label: "+91 97••••2210" },
  { id: "c1", type: "vehicle", label: "KA-05-MH-4421" },
  { id: "l1", type: "location", label: "Yeshwanthpur" },
  { id: "l2", type: "location", label: "Mysuru Rd" },
];

export const networkEdges = [
  { source: "s1", target: "p1" },
  { source: "s1", target: "c1" },
  { source: "s2", target: "p2" },
  { source: "s2", target: "s1" },
  { source: "s3", target: "s2" },
  { source: "s1", target: "l1" },
  { source: "s2", target: "l2" },
  { source: "v1", target: "l1" },
  { source: "w1", target: "l1" },
  { source: "c1", target: "l2" },
];

export const severityColor = (s: Severity) =>
  s === "critical" ? "text-danger" : s === "high" ? "text-warning" : s === "medium" ? "text-cyan-glow" : "text-muted-foreground";

export const severityBg = (s: Severity) =>
  s === "critical"
    ? "bg-danger/15 text-danger ring-1 ring-danger/30"
    : s === "high"
      ? "bg-warning/15 text-warning ring-1 ring-warning/30"
      : s === "medium"
        ? "bg-cyan-glow/15 text-cyan-glow ring-1 ring-cyan-glow/30"
        : "bg-muted/40 text-muted-foreground ring-1 ring-white/10";