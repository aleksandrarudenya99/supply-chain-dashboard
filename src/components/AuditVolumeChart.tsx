import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { MonthlyAuditVolume } from "../types/audit";

interface Props {
  data: MonthlyAuditVolume[];
}

export function AuditVolumeChart({ data }: Props) {
  return (
    <div className="panel">
      <h2>Monthly audit volume</h2>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="completed" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563eb" stopOpacity={0.5} />
              <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="month" stroke="#64748b" />
          <YAxis stroke="#64748b" />
          <Tooltip />
          <Legend />
          <Area
            type="monotone"
            dataKey="completed"
            name="Completed"
            stroke="#2563eb"
            fill="url(#completed)"
            strokeWidth={2}
          />
          <Area type="monotone" dataKey="inProgress" name="In progress" stroke="#f59e0b" fill="none" strokeWidth={2} />
          <Area type="monotone" dataKey="flagged" name="Flagged" stroke="#dc2626" fill="none" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
