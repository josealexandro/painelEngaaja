export type MetricCard = {
  id: string;
  label: string;
  value: string;
  helperText?: string;
};

export type TimeSeriesPoint = {
  label: string;
  value: number;
};

export type EngaajaDashboardData = {
  metrics: MetricCard[];
  surveyGrowth: TimeSeriesPoint[];
};

export type ChaamaDashboardData = {
  metrics: MetricCard[];
};

