import type { KpiSummary, MonthlyAuditVolume, RegionSummary } from "../types/audit";

// Illustrative data shaped after the supply-chain audit platform (400K+ audits,
// 180 countries) built at Godel Technologies — numbers are representative samples,
// not real customer data.

export const kpis: KpiSummary[] = [
  { label: "Audits completed (YTD)", value: "412,384", delta: "+18% YoY", trend: "up" },
  { label: "Countries covered", value: "180", trend: "flat" },
  { label: "Avg. page load time", value: "1.0s", delta: "10x faster than baseline", trend: "up" },
  { label: "Compliance rate", value: "94.2%", delta: "+2.1 pts", trend: "up" },
];

export const monthlyVolume: MonthlyAuditVolume[] = [
  { month: "Jan", completed: 28400, inProgress: 3200, flagged: 410 },
  { month: "Feb", completed: 30100, inProgress: 3400, flagged: 380 },
  { month: "Mar", completed: 33250, inProgress: 3600, flagged: 460 },
  { month: "Apr", completed: 35900, inProgress: 3100, flagged: 320 },
  { month: "May", completed: 37650, inProgress: 3800, flagged: 510 },
  { month: "Jun", completed: 39200, inProgress: 4000, flagged: 470 },
  { month: "Jul", completed: 41100, inProgress: 3700, flagged: 390 },
  { month: "Aug", completed: 43980, inProgress: 4200, flagged: 440 },
];

export const regionSummaries: RegionSummary[] = [
  { region: "EMEA", countries: 54, auditsCompleted: 142300, avgResponseTimeMs: 210, complianceRate: 0.96 },
  { region: "APAC", countries: 41, auditsCompleted: 118750, avgResponseTimeMs: 260, complianceRate: 0.91 },
  { region: "Americas", countries: 38, auditsCompleted: 103200, avgResponseTimeMs: 195, complianceRate: 0.95 },
  { region: "Africa", countries: 47, auditsCompleted: 48134, avgResponseTimeMs: 240, complianceRate: 0.89 },
];
