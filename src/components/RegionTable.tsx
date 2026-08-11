import type { RegionSummary } from "../types/audit";

interface Props {
  data: RegionSummary[];
}

export function RegionTable({ data }: Props) {
  return (
    <div className="panel">
      <h2>Regional breakdown</h2>
      <table className="region-table">
        <thead>
          <tr>
            <th>Region</th>
            <th>Countries</th>
            <th>Audits completed</th>
            <th>Avg. response</th>
            <th>Compliance</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.region}>
              <td>{row.region}</td>
              <td>{row.countries}</td>
              <td>{row.auditsCompleted.toLocaleString()}</td>
              <td>{row.avgResponseTimeMs} ms</td>
              <td>
                <span className={`badge ${row.complianceRate >= 0.93 ? "badge-good" : "badge-warn"}`}>
                  {(row.complianceRate * 100).toFixed(1)}%
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
