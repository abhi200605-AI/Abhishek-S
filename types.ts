
export interface KeyMetric {
  label: string;
  value: string;
  change?: string;
  changeType?: 'positive' | 'negative';
}

export interface ChartDataPoint {
  name: string;
  [key: string]: number | string;
}

export interface Chart {
  title: string;
  type: 'bar' | 'line' | 'pie';
  data: ChartDataPoint[];
  dataKey: string;
  categoryKey?: string; 
}

export interface AnalysisResult {
  summary: string;
  keyMetrics: KeyMetric[];
  charts: Chart[];
}
