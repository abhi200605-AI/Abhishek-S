
import React from 'react';
import { AnalysisResult } from '../types';
import KeyMetrics from './KeyMetrics';
import ChartCard from './ChartCard';

interface DashboardProps {
  result: AnalysisResult;
}

const Dashboard: React.FC<DashboardProps> = ({ result }) => {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold mb-4 text-indigo-400">Analysis Summary</h2>
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
            <p className="text-gray-300 leading-relaxed">{result.summary}</p>
        </div>
      </div>

      <div>
        <h2 className="text-3xl font-bold mb-4 text-indigo-400">Key Metrics</h2>
        <KeyMetrics metrics={result.keyMetrics} />
      </div>

      <div>
        <h2 className="text-3xl font-bold mb-4 text-indigo-400">Visualizations</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {result.charts.map((chart, index) => (
            <ChartCard key={index} chart={chart} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
