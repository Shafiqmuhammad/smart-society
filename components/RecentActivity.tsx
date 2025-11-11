import React from 'react';
import { Activity } from '../types';

const mockActivities: Activity[] = [
    { id: '1', description: 'Priya Singh completed #R2023-005' },
    { id: '2', description: 'Rolya Singh submitted #AR2023-0/3 #ARE013-010' },
    { id: '3', description: 'Admin created new user B-202' },
];

const RecentActivity: React.FC = () => {
    return (
        <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-bold text-s-dark-blue mb-4">Recent Activity</h3>
            <ul className="mt-4 space-y-3">
                {mockActivities.map(activity => (
                    <li key={activity.id} className="flex items-start">
                        <div className="mt-1 h-2 w-2 rounded-full bg-s-teal flex-shrink-0"></div>
                        <p className="ml-3 text-sm text-gray-700">
                            {activity.description}
                        </p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default RecentActivity;