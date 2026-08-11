# Supply Chain Audit Dashboard

A React + TypeScript dashboard for a supply-chain audit platform — modeled after the
**400K+ audits / 180 countries** platform I worked on at Godel Technologies, where I sped
up page loads 10x (10s → 1s) through caching, multithreading, and API-response
optimization. This sample focuses on the frontend: componentized, typed, and built to
consume a real API with minimal changes (currently backed by mock data so it runs
standalone).

## Stack

React 18 · TypeScript · Vite · Recharts · CSS (no framework, so the styling choices are
easy to inspect)

## Architecture

```mermaid
flowchart TB
    subgraph API["Backend API (future)"]
        E["/api/audits/summary"]
        F["/api/audits/regions"]
    end

    subgraph App["React app"]
        A[App.tsx]
        B[KpiCard]
        C[AuditVolumeChart]
        D[RegionTable]
        M["data/mockData.ts<br/>(swap for API calls)"]
        T["types/audit.ts<br/>shared contracts"]
    end

    E -.->|swap in| M
    F -.->|swap in| M
    M --> A
    A --> B
    A --> C
    A --> D
    T -.-> M
    T -.-> C
    T -.-> D
```

Data access is isolated in `src/data/mockData.ts` behind the same shape defined in
`src/types/audit.ts`, so pointing the dashboard at a real backend is a matter of
replacing that one module with `fetch`/React Query calls — the components don't change.

## Project structure

```
src/
  components/   KpiCard, AuditVolumeChart, RegionTable
  data/         mockData.ts — swap this for real API calls
  types/        shared TypeScript contracts for audit data
  App.tsx
  main.tsx
```

## Running locally

```bash
npm install
npm run dev
```

Then open the printed local URL (Vite default: `http://localhost:5173`).

## Build

```bash
npm run build
```

## Notes

Numbers shown (audit volume, compliance rate, response times) are illustrative sample
data, not real customer data, sized to match the scale of the production platform this
is modeled on.

---
Aliaksandra Rudzenia · Senior Full-Stack Developer
