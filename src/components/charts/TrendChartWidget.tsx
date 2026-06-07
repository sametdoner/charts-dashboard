import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import type { TrendChartConfig } from '../../types/charts';
import { getLabelColor } from '../../utils/colors';
import { ChartLegend } from './ChartLegend';
import { formatValue } from '../../utils/helper';

export function TrendChartWidget({ chart }: { chart: TrendChartConfig }) {
  const [hiddenLabels, setHiddenLabels] = useState<string[]>([]);

  const toggleLabel = (label: string) => {
    setHiddenLabels((prev) =>
      prev.includes(label) ? prev.filter((hiddenLabel) => hiddenLabel !== label) : [...prev, label],
    );
  };

  return (
    <>
      <div className='h-[300px] min-w-0 w-full'>
        <ResponsiveContainer width='100%' height='100%' initialDimension={{ width: 800, height: 300 }}>
          <LineChart data={chart.data} margin={{ top: 8, right: 12, bottom: 56, left: 0 }}>
            <XAxis
              dataKey='date'
              height={72}
              tickMargin={12}
              tick={{ fill: '#64748b', fontSize: 12 }}
              axisLine={{ stroke: '#e2e8f0' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#64748b', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => formatValue(Number(value), chart.valueFormat)}
            />
            <Tooltip
              contentStyle={{
                border: '1px solid #e2e8f0',
                borderRadius: 8,
                boxShadow: '0 10px 24px rgba(15, 23, 42, 0.12)',
              }}
              labelStyle={{ color: '#0f172a', fontWeight: 600 }}
              itemStyle={{ color: '#475569' }}
              formatter={(value) => formatValue(Number(value), chart.valueFormat)}
            />
            {chart.labels
              .filter((label) => !hiddenLabels.includes(label))
              .map((label) => (
                <Line
                  key={label}
                  type='monotone'
                  dataKey={label}
                  stroke={getLabelColor(label)}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4 }}
                />
              ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
      <ChartLegend labels={chart.labels} hiddenLabels={hiddenLabels} onToggleLabel={toggleLabel} />
    </>
  );
}
