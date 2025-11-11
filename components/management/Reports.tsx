import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const serviceRequestData = [
  { name: 'Plumbing', value: 40 },
  { name: 'Electrical', value: 30 },
  { name: 'Carpentry', value: 20 },
  { name: 'Other', value: 10 },
];
const COLORS = ['#0d1b2a', '#1b263b', '#415a77', '#778da9'];

const financialsData = [
  { name: 'Maintenance', Collected: 250000, Due: 40000 },
  { name: 'Clubhouse', Collected: 50000, Due: 5000 },
  { name: 'Parking', Collected: 75000, Due: 10000 },
];

const Reports: React.FC = () => {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-s-dark-blue">Reporting & Analytics</h1>
                <p className="text-s-text-gray">Generate reports for data-driven decision-making.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-md p-6">
                    <h3 className="text-lg font-bold text-s-dark-blue mb-4">Service Requests by Category</h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <PieChart>
                                <Pie data={serviceRequestData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>
                                    {serviceRequestData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div className="bg-white rounded-xl shadow-md p-6">
                    <h3 className="text-lg font-bold text-s-dark-blue mb-4">Financials by Category (This Year)</h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart data={financialsData} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="number" />
                                <YAxis type="category" dataKey="name" width={80} />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="Collected" stackId="a" fill="#22c55e" />
                                <Bar dataKey="Due" stackId="a" fill="#ef4444" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reports;
