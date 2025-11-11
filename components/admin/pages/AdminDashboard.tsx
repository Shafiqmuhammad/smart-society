import React from 'react';
import { UsersIcon, WrenchScrewdriverIcon, DocumentTextIcon, BanknotesIcon } from '@heroicons/react/24/outline';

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


const AdminDashboard: React.FC = () => {
    const iconClass = "h-8 w-8 text-white";
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-s-dark-blue">Admin Dashboard</h1>
                <p className="text-s-text-gray">System-wide overview of all portals.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon={<UsersIcon className={iconClass} />} title="Total Users" value="175" color="bg-s-teal" />
                <StatCard icon={<WrenchScrewdriverIcon className={iconClass} />} title="All Open Requests" value="12" color="bg-yellow-500" />
                <StatCard icon={<DocumentTextIcon className={iconClass} />} title="All Pending Applications" value="5" color="bg-blue-500" />
                <StatCard icon={<BanknotesIcon className={iconClass} />} title="Total Monthly Revenue" value="₹ 65,000" color="bg-s-green" />
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-bold text-s-dark-blue mb-4">Critical System Alerts</h3>
                 <ul className="space-y-3">
                    <li className="flex items-center p-3 bg-red-50 rounded-lg">
                        <div className="h-3 w-3 rounded-full bg-red-500 flex-shrink-0"></div>
                        <p className="ml-3 text-sm text-red-800">
                            <strong>High Priority:</strong> Service request #SR-2024-088 has been open for more than 72 hours.
                        </p>
                    </li>
                     <li className="flex items-center p-3 bg-yellow-50 rounded-lg">
                         <div className="h-3 w-3 rounded-full bg-yellow-500 flex-shrink-0"></div>
                        <p className="ml-3 text-sm text-yellow-800">
                           <strong>Warning:</strong> Multiple failed login attempts for user 'MANAGER-02'.
                        </p>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default AdminDashboard;
