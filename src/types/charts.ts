export type ChartType = 'bar' | 'trend'

export type BaseChartConfig = {
  id: string
  title: string;
  description?: string;
  type: ChartType;
  valueFormat?: 'number' | 'percent'
}

export type BarChartConfig = BaseChartConfig & {
  type: 'bar';
  data: {
    label: string;
    value: number;
  }[];
}

export type TrendChartConfig = BaseChartConfig & {
  type: 'trend';
  labels: string[];
  data: {
    date: string;
    [label: string]: number | string;
   }[];
}

export type ChartConfig = BarChartConfig | TrendChartConfig;