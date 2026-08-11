import type { KpiSummary } from "../types/audit";

export function KpiCard({ label, value, delta, trend }: KpiSummary) {
  const trendColor = trend === "up" ? "#1a9c5e" : trend === "down" ? "#c0392b" : "#64748b";

  return (
    <div className="kpi-card">
      <span className="kpi-label">{label}</span>
      <span className="kpi-value">{value}</span>
      {delta && (
        <span className="kpi-delta" style={{ color: trendColor }}>
          {delta}
        </span>
      )}
    </div>
  );
}
