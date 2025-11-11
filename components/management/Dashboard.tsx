import React from 'react';
import { UsersIcon, WrenchScrewdriverIcon, DocumentTextIcon, BanknotesIcon } from '@heroicons/react/24/outline';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const StatCard: React.FC<{ icon: React.ReactNode, title: string, value: string, color: string }> = ({ icon, title, value, color }) => (
    <div className="bg-white rounded-xl shadow-md p-6 flex items-center space-x-4">
        <div className={`p-3 rounded-full ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-s-text-gray text-sm">{title}</p>
            <p className="text-2xl font-bold text-s-dark-blue">{value}</p>
        </div>
    </div>
);

const revenueData = [
  { name: 'Mar', revenue: 50000 },
  { name: 'Apr', revenue: 45000 },
  { name: 'May', revenue: 60000 },
  { name: 'Jun', revenue: 55000 },
  { name: 'Jul', revenue: 62000 },
  { name: 'Aug', revenue: 65000 },
];

const Dashboard: React.FC = () => {
    const iconClass = "h-8 w-8 text-white";
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-s-dark-blue">Management Dashboard</h1>
                <p className="text-s-text-gray">Overview of society operations and financials.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon={<UsersIcon className={iconClass} />} title="Total Residents" value="152" color="bg-s-teal" />
                <StatCard icon={<WrenchScrewdriverIcon className={iconClass} />} title="Open Service Requests" value="8" color="bg-yellow-500" />
                <StatCard icon={<DocumentTextIcon className={iconClass} />} title="Pending Applications" value="3" color="bg-blue-500" />
                <StatCard icon={<BanknotesIcon className={iconClass} />} title="Monthly Revenue" value="₹ 65,000" color="bg-s-green" />
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-bold text-s-dark-blue mb-4">Financial Overview (Last 6 Months)</h3>
                <div style={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer>
                        <BarChart data={revenueData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="revenue" fill="#415a77" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
