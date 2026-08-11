import { AuditVolumeChart } from "./components/AuditVolumeChart";
import { KpiCard } from "./components/KpiCard";
import { RegionTable } from "./components/RegionTable";
import { kpis, monthlyVolume, regionSummaries } from "./data/mockData";

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Supply Chain Audit Dashboard</h1>
        <p>400K+ audits across 180 countries — sample dashboard over mock data</p>
      </header>

      <section className="kpi-grid">
        {kpis.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </section>

      <section className="content-grid">
        <AuditVolumeChart data={monthlyVolume} />
        <RegionTable data={regionSummaries} />
      </section>
    </div>
  );
}

export default App;
