import { useState } from 'react';
import { BarChart, XAxis, YAxis, Tooltip, Bar, ResponsiveContainer } from 'recharts';
import type { BarChartConfig } from '../../types/charts';
import { getLabelColor } from '../../utils/colors';
import { ChartLegend } from './ChartLegend';
import { formatValue } from '../../utils/helper';

type BarShapeProps = {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  payload?: {
    label: string;
  };
};

export function BarChartWidget({ chart }: { chart: BarChartConfig }) {
  const [hiddenLabels, setHiddenLabels] = useState<string[]>([]);
  const labels = chart.data.map((item) => item.label);
  const visibleData = chart.data.filter((item) => !hiddenLabels.includes(item.label));

  const toggleLabel = (label: string) => {
    setHiddenLabels((prev) =>
      prev.includes(label) ? prev.filter((hiddenLabel) => hiddenLabel !== label) : [...prev, label],
    );
  };

  return (
    <>
      <div className='h-[300px] min-w-0 w-full'>
        <ResponsiveContainer width='100%' height='100%' initialDimension={{ width: 800, height: 300 }}>
          <BarChart data={visibleData} margin={{ top: 8, right: 8, bottom: 56, left: 0 }}>
            <XAxis
              dataKey='label'
              interval={0}
              angle={-35}
              textAnchor='end'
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
              cursor={false}
              formatter={(value) => formatValue(Number(value), chart.valueFormat)}
              contentStyle={{
                border: '1px solid #e2e8f0',
                borderRadius: 8,
                boxShadow: '0 10px 24px rgba(15, 23, 42, 0.12)',
              }}
              labelStyle={{ color: '#0f172a', fontWeight: 600 }}
              itemStyle={{ color: '#475569' }}
            />
            <Bar
              dataKey='value'
              shape={(props: BarShapeProps) => {
                const label = props.payload?.label;

                return (
                  <rect
                    x={props.x}
                    y={props.y}
                    width={props.width}
                    height={props.height}
                    rx={4}
                    ry={4}
                    fill={getLabelColor(label ?? 'Unknown')}
                  />
                );
              }}></Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <ChartLegend labels={labels} hiddenLabels={hiddenLabels} onToggleLabel={toggleLabel} />
    </>
  );
}
