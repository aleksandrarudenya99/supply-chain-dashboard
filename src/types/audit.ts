export interface MonthlyAuditVolume {
  month: string;
  completed: number;
  inProgress: number;
  flagged: number;
}

export interface RegionSummary {
  region: string;
  countries: number;
  auditsCompleted: number;
  avgResponseTimeMs: number;
  complianceRate: number; // 0-1
}

export interface KpiSummary {
  label: string;
  value: string;
  delta?: string;
  trend?: "up" | "down" | "flat";
}
