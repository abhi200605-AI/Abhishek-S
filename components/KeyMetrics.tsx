
import React from 'react';
import { KeyMetric } from '../types';

interface KeyMetricsProps {
  metrics: KeyMetric[];
}

const MetricCard: React.FC<{ metric: KeyMetric }> = ({ metric }) => {
    const isPositive = metric.changeType === 'positive';
    const changeColor = isPositive ? 'text-green-400' : 'text-red-400';

    return (
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg transform hover:-translate-y-1 transition-transform duration-300">
            <p className="text-sm text-gray-400 font-medium">{metric.label}</p>
            <p className="text-3xl font-bold text-white mt-1">{metric.value}</p>
            {metric.change && (
                <div className="flex items-center mt-2 text-sm">
                    <span className={changeColor}>{metric.change}</span>
                    <span className="text-gray-500 ml-1"> from last period</span>
                </div>
            )}
        </div>
    );
};

const KeyMetrics: React.FC<KeyMetricsProps> = ({ metrics }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {metrics.map((metric, index) => (
        <MetricCard key={index} metric={metric} />
      ))}
    </div>
  );
};

export default KeyMetrics;
