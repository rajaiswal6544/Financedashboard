# Finance Dashboard

A responsive finance dashboard built with React, TypeScript, Tailwind CSS, Zustand, and Recharts. The app uses mock data only, but behaves like a product-ready frontend with persisted transactions, role-based actions, dark mode, filters, charts, export, and friendly empty/loading/error states.

## Project Overview

This dashboard is designed like a lightweight finance workspace:

- `Dashboard Overview` for balance, income, expenses, and chart-based visibility
- `Transactions` for searching, filtering, sorting, and admin-only CRUD actions
- `Insights` for dynamically derived summaries like savings and monthly comparisons
- `Role Simulation` so the same UI can behave differently for viewers and admins

## Features Implemented

- Responsive dashboard layout for mobile, tablet, and desktop
- Summary cards for total balance, income, and expenses
- Balance trend line chart with tooltips
- Expense breakdown pie chart with percentage shares
- Transactions table with:
  - Search by category or amount
  - Filter by transaction type
  - Filter by date range
  - Sort by date or amount
- Simulated role-based UI:
  - `Viewer` can only view data
  - `Admin` can add, edit, and delete transactions
- Admin transaction modal with validation
- Dynamically generated insights:
  - Highest spending category
  - Current vs previous month comparison
  - Total savings
- Zustand-powered state with derived selectors
- Local storage persistence for:
  - Transactions
  - Theme
  - Selected role
- Dark mode toggle
- CSV export for visible transactions
- Toast notifications for role changes and CRUD actions
- Skeleton loading state
- Friendly empty and no-results states

## Tech Stack

- React with hooks
- TypeScript
- Tailwind CSS
- Zustand
- Recharts
- Vite

## Folder Structure

```text
src/
  components/
  hooks/
  pages/
  store/
  utils/
```

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

## Design Decisions

- Zustand is used as the single state boundary so role, filters, transactions, and derived dashboard data stay centralized and avoid prop drilling.
- Transaction utilities handle normalization and derived calculations outside the UI layer, which keeps components focused on rendering.
- Mock data is intentionally imperfect, including duplicate IDs and missing category content, to demonstrate edge-case handling.
- The visual design uses soft cards, subtle motion, strong spacing, and clear green/red financial cues for a more polished UX.
- Theme persistence is included so the app feels closer to a real product experience.

## Edge Cases Handled

- Empty datasets show friendly placeholders instead of broken charts/tables
- Large numbers are formatted in INR using `Intl.NumberFormat`
- Negative balances are clearly highlighted
- Duplicate IDs from mock data are normalized safely
- Missing or blank categories fall back to `Uncategorized`
- Invalid transaction records are filtered out during sanitization
- Very long category names are truncated in the table while remaining accessible via `title`
- Invalid date ranges show inline error feedback
- Viewer mode blocks admin actions both visually and logically
- No results after filtering shows a dedicated empty state
- Insights still render useful messaging when there are no expenses or no previous month values

## Notes

- The app starts with mock data and no backend dependency.
- Because this repository began empty, the full app scaffold and configuration were created from scratch.
