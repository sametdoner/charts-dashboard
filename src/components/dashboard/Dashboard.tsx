import { useEffect, useState } from 'react';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { ChevronDownIcon, XMarkIcon } from '@heroicons/react/20/solid';
import { charts } from '../../data/charts';
import { loadActiveChartIds, saveActiveChartIds } from '../../utils/storage';
import type { ChartConfig } from '../../types/charts';
import { BarChartWidget } from '../charts/BarChartWidget';
import { TrendChartWidget } from '../charts/TrendChartWidget';
import { EmptyState } from './EmptyState';

const DEFAULT_CHART_IDS = charts.map((chart) => chart.id);

function renderChart(chart: ChartConfig) {
  if (chart.type === 'bar') {
    return <BarChartWidget chart={chart} />;
  }
  return <TrendChartWidget chart={chart} />;
}

export function Dashboard() {
  const [activeChartIds, setActiveChartIds] = useState<string[]>(() => loadActiveChartIds(DEFAULT_CHART_IDS));

  useEffect(() => {
    saveActiveChartIds(activeChartIds);
  }, [activeChartIds]);

  const handleAddChart = (chartId: string) => {
    setActiveChartIds((prev) => (prev.includes(chartId) ? prev : [...prev, chartId]));
  };

  const handleRemoveChart = (chartId: string) => {
    setActiveChartIds((prev) => prev.filter((activeChartId) => activeChartId !== chartId));
  };

  const activeCharts = charts.filter((chart) => activeChartIds.includes(chart.id));
  const inactiveCharts = charts.filter((chart) => !activeChartIds.includes(chart.id));

  return (
    <main className='mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 text-left sm:px-6 lg:px-8'>
      <header className='flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-end'>
        <Menu as='div' className='relative'>
          <MenuButton className='inline-flex w-full items-center justify-center gap-2 rounded-md bg-slate-950 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950 sm:w-auto'>
            Add Chart
            <ChevronDownIcon aria-hidden='true' className='size-4' />
          </MenuButton>

          <MenuItems className='absolute right-0 z-10 mt-2 w-72 origin-top-right rounded-md border border-slate-200 bg-white p-1.5 shadow-lg outline-none'>
            {inactiveCharts.length > 0 ? (
              inactiveCharts.map((chart) => (
                <MenuItem key={chart.id}>
                  <button
                    type='button'
                    className='block w-full rounded px-3 py-2.5 text-left text-sm font-medium text-slate-700 data-focus:bg-slate-100'
                    onClick={() => handleAddChart(chart.id)}>
                    {chart.title}
                  </button>
                </MenuItem>
              ))
            ) : (
              <div className='px-3 py-2.5 text-sm text-slate-500'>All charts are visible</div>
            )}
          </MenuItems>
        </Menu>
      </header>

      {activeCharts.length > 0 ? (
        <section className='grid gap-5 lg:grid-cols-2 md:grid-cols-2'>
          {activeCharts.map((chart) => (
            <article
              key={chart.id}
              className='min-w-0 rounded-lg border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/60 transition hover:border-slate-300 hover:shadow-md hover:shadow-slate-200/70'>
              <div className='mb-5 flex items-start justify-between gap-3'>
                <h2 className='m-0 text-base font-semibold tracking-normal text-slate-950'>{chart.title}</h2>
                <button
                  type='button'
                  aria-label={`Remove ${chart.title}`}
                  className='rounded-md p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950'
                  onClick={() => handleRemoveChart(chart.id)}>
                  <XMarkIcon aria-hidden='true' className='size-5' />
                </button>
              </div>
              {renderChart(chart)}
            </article>
          ))}
        </section>
      ) : (
        <EmptyState
          title='No charts selected'
          description='Add a chart from the dropdown to start building your dashboard view.'
          actionLabel='Add all charts'
          onAction={() => setActiveChartIds(DEFAULT_CHART_IDS)}
        />
      )}
    </main>
  );
}
