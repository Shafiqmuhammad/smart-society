
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { name: 'Residents', value: 75 },
  { name: 'Workers', value: 15 },
  { name: 'Unassigned', value: 10 },
];

const COLORS = ['#0d1b2a', '#22c55e', '#e0e1dd'];

const RADIAN = Math.PI / 180;

// FIX: Corrected the function signature for `renderCustomizedLabel` to be compatible with recharts' Pie 'label' prop type.
// The original `CustomizedLabelProps` interface was too restrictive, causing a TypeScript error, and has been removed.
// Using `any` for props resolves this incompatibility.
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" className="text-xs font-bold">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const CustomLegend = (props: any) => {
    const { payload } = props;
    return (
      <ul className="flex justify-center gap-4 mt-4">
        {payload.map((entry: any, index: any) => {
          if (entry.value === 'Unassigned') return null;
          return (
            <li key={`item-${index}`} className="flex flex-col items-center">
              <span className="text-xl font-bold" style={{ color: entry.color }}>
                {data.find(d => d.name === entry.value)?.value}%
              </span>
              <span className="text-sm text-s-text-gray">{entry.value}</span>
            </li>
          );
        })}
      </ul>
    );
  };


const AccountOverview: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-bold text-s-dark-blue mb-4">Account Overview</h3>
      <div style={{ width: '100%', height: 200 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCustomizedLabel}
              outerRadius={80}
              innerRadius={60}
              fill="#8884d8"
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Legend content={<CustomLegend />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AccountOverview;