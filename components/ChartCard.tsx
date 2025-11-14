
import React from 'react';
import { Chart as ChartType, ChartDataPoint } from '../types';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell,
} from 'recharts';

interface ChartCardProps {
  chart: ChartType;
}

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#0088FE', '#00C49F'];

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-700 text-white p-3 border border-gray-600 rounded-md shadow-lg">
          <p className="label font-bold">{`${label}`}</p>
          {payload.map((pld: any, index: number) => (
              <p key={index} style={{ color: pld.color }}>{`${pld.name}: ${pld.value}`}</p>
          ))}
        </div>
      );
    }
  
    return null;
};

const renderChart = (chart: ChartType) => {
  switch (chart.type) {
    case 'bar':
      return (
        <BarChart data={chart.data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
          <XAxis dataKey={chart.categoryKey || 'name'} stroke="#a0aec0" />
          <YAxis stroke="#a0aec0" />
          <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(136, 132, 216, 0.1)'}} />
          <Legend />
          <Bar dataKey={chart.dataKey} fill="#8884d8" />
        </BarChart>
      );
    case 'line':
      return (
        <LineChart data={chart.data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
          <XAxis dataKey={chart.categoryKey || 'name'} stroke="#a0aec0" />
          <YAxis stroke="#a0aec0" />
          <Tooltip content={<CustomTooltip />} cursor={{stroke: '#8884d8', strokeWidth: 1}}/>
          <Legend />
          <Line type="monotone" dataKey={chart.dataKey} stroke="#82ca9d" activeDot={{ r: 8 }} />
        </LineChart>
      );
    case 'pie':
      return (
        <PieChart>
          <Pie
            data={chart.data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={100}
            fill="#8884d8"
            dataKey={chart.dataKey}
            nameKey={chart.categoryKey || 'name'}
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
          >
            {chart.data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend />
        </PieChart>
      );
    default:
      return <p>Unsupported chart type</p>;
  }
};

const ChartCard: React.FC<ChartCardProps> = ({ chart }) => {
  return (
    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg h-96">
      <h3 className="text-xl font-semibold mb-4 text-white text-center">{chart.title}</h3>
      <ResponsiveContainer width="100%" height="100%">
        {renderChart(chart)}
      </ResponsiveContainer>
    </div>
  );
};

export default ChartCard;
