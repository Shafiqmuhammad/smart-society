import React from 'react';
import { BellIcon, CurrencyDollarIcon, WrenchScrewdriverIcon } from '@heroicons/react/24/outline';

const StatCard: React.FC<{ icon: React.ReactNode, title: string, value: string, color: string }> = ({ icon, title, value, color }) => (
    <div className="bg-white rounded-xl shadow-md p-6 flex items-center space-x-4">
        <div className={`p-3 rounded-full ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-s-text-gray text-sm">{title}</p>
            <p className="text-xl font-bold text-s-dark-blue">{value}</p>
        </div>
    </div>
);


const Dashboard: React.FC = () => {
  const iconClass = "h-6 w-6 text-white";
  return (
    <div className="space-y-6">
        <div>
            <h1 className="text-3xl font-bold text-s-dark-blue">Welcome, Rohan!</h1>
            <p className="text-s-text-gray">Here's a summary of your society account.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <StatCard icon={<CurrencyDollarIcon className={iconClass} />} title="Amount Due" value="₹ 2,500.00" color="bg-red-500" />
            <StatCard icon={<WrenchScrewdriverIcon className={iconClass} />} title="Open Service Requests" value="1" color="bg-yellow-500" />
            <StatCard icon={<BellIcon className={iconClass} />} title="Unread Notices" value="3" color="bg-s-teal" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-bold text-s-dark-blue mb-4">Recent Notices</h3>
                <ul className="space-y-3">
                    <li className="flex items-start">
                         <div className="mt-1.5 h-2 w-2 rounded-full bg-s-teal flex-shrink-0"></div>
                        <p className="ml-3 text-sm text-gray-700">Annual General Meeting on 30th August 2024.</p>
                    </li>
                     <li className="flex items-start">
                         <div className="mt-1.5 h-2 w-2 rounded-full bg-s-teal flex-shrink-0"></div>
                        <p className="ml-3 text-sm text-gray-700">Water supply disruption on 15th August for maintenance.</p>
                    </li>
                     <li className="flex items-start">
                         <div className="mt-1.5 h-2 w-2 rounded-full bg-s-teal flex-shrink-0"></div>
                        <p className="ml-3 text-sm text-gray-700">Clubhouse will be closed for renovation from 20th August.</p>
                    </li>
                </ul>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-bold text-s-dark-blue mb-4">Quick Actions</h3>
                <div className="flex flex-col sm:flex-row gap-4">
                    <button className="flex-1 bg-s-teal text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90 transition-colors">Pay Bills</button>
                    <button className="flex-1 bg-s-light-blue text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90 transition-colors">New Service Request</button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Dashboard;
