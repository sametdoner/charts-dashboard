# Mindsite Dashboard

A small React dashboard that displays multiple charts for retailer and brand metrics. The project uses static mock data and focuses on reusable chart components, stable label colors, and a simple dashboard layout where charts can be added or removed dynamically.

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Recharts
- Headless UI

## How to Run

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Run lint checks:

```bash
npm run lint
```

Run tests:

```bash
npm run test
```

## Dashboard Features

- Four chart configurations are defined in `src/data/charts.ts`.
- The dashboard includes both bar charts and trend charts:
  - Buybox Win Rate by Brand
  - Availability by Retailer
  - Search Visibility Trend
  - Price Index Trend
- Charts can be removed from the dashboard.
- Removed charts can be added back from the Add Chart dropdown.
- Active chart selection is persisted in local storage.
- Chart legends use the same label colors as the chart elements.
- Legend items can be clicked to hide or show a label within a chart.

## Color Strategy

Color assignment is centralized in `src/utils/colors.ts`. Known labels such as Amazon, Walmart, Target, BestBuy, Apple, Samsung, Nike, and Adidas have predefined colors, so the same label always uses the same color across bar charts, trend charts, and legends. Chart components never define their own colors directly; they call `getLabelColor(label)` instead.

For new labels that are not in the predefined map, `getLabelColor` uses a deterministic hash of the label name to select a color from a fallback palette. The fallback result depends only on the label text, not on render order, chart order, or which charts are currently visible. This means charts can appear or disappear dynamically without changing the color for an existing label. If the number of unknown labels grows beyond the fallback palette, collisions are possible, but the assignment remains stable and predictable.

## Architecture Decisions

Chart data is represented with a discriminated TypeScript union in `src/types/charts.ts`. Bar charts and trend charts share common metadata, but each chart type keeps the data shape it needs. This makes `Dashboard.tsx` able to render charts through a small `renderChart` function while still preserving type safety for each widget.

The dashboard owns chart visibility state because add/remove behavior is a dashboard-level concern. Individual chart widgets own only their local legend filtering state, so hiding a label in one chart does not unexpectedly affect another chart. This keeps chart-level interactions isolated while still reusing the same legend UI and color mapping across chart types. Shared behavior, such as color mapping, value formatting, and local storage, lives in `src/utils` instead of inside the UI components.

Reusable chart rendering is split into `BarChartWidget`, `TrendChartWidget`, and `ChartLegend`. The widgets handle chart-library details such as axes, tooltip formatting, responsive sizing, and value formatting, while `ChartLegend` provides the same interaction model for both chart types. Layout and application shell concerns are kept separate in `Dashboard`, `Navbar`, and `Footer`.

## Performance Notes

The dashboard keeps optimization simple because the current data set is small and static. Chart rendering is isolated per widget, so legend filtering only updates the chart being interacted with, while shared formatting and color logic remain lightweight utility functions. For larger data sets or a larger number of charts, the chart widgets could be lazy-loaded to split Recharts out of the initial bundle, and expensive derived data such as filtered chart rows could be memoized.

## Testing

The test suite uses Vitest and focuses on the shared utility logic that supports the main case requirements. `colors.test.ts` checks predefined and fallback color behavior, `helper.test.ts` checks value formatting, and `storage.test.ts` checks active chart persistence. Component tests are intentionally left out for this small dashboard because the main reusable behavior is covered at the utility level without adding chart-library test complexity.
