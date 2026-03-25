# BuildSync — Construction Workflow Reliability Platform

A premium, production-quality frontend portfolio project that simulates how construction data (invoices, vendors, projects, purchase orders) flows between a field operations system and an accounting/ERP system. Built as a Product Analyst showcase.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI Library:** shadcn/ui
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **Charts:** Recharts

## Pages

| Route | Description |
|---|---|
| `/` | Premium landing page with hero, dashboard preview, and feature cards |
| `/dashboard` | Full interactive dashboard with 4 tabbed sections |

## Dashboard Sections

1. **Sync Records** — Searchable, filterable, sortable data table with click-to-inspect detail panel (overview, mapping, validation, timeline, analyst notes)
2. **Failure Insights** — Bar chart + ranked list of failure categories with severity badges
3. **Recommendations** — Product improvement cards with impact/category/owner
4. **Case Study** — Portfolio-style section (problem, workflow, edge cases, metrics)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx               # Root layout (light theme)
│   ├── page.tsx                 # Landing page
│   ├── globals.css              # Global styles
│   └── dashboard/page.tsx       # Dashboard page
├── components/
│   ├── ui/                      # shadcn/ui primitives
│   └── dashboard/
│       ├── motion-wrappers.tsx   # Framer Motion components
│       ├── metrics-grid.tsx      # Summary metric cards
│       ├── sync-table.tsx        # Sync records data table
│       ├── record-detail-panel.tsx # Record detail drawer
│       ├── failure-insights.tsx  # Failure analytics + charts
│       ├── recommendations.tsx   # Product recommendations
│       └── case-study.tsx        # Case study section
└── lib/
    ├── utils.ts                 # Utility functions
    └── mock-data.ts             # All mock data (isolated)
```
