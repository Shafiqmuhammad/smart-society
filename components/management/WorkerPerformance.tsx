import React from 'react';
import { Worker, WorkerStatus } from '../../types';

const mockWorkers: Worker[] = [
    { id: '1', name: 'Ramesh Kumar', specialty: 'Plumbing', status: WorkerStatus.Available, completedTasks: 12, avgResolutionTime: '3.5 hours' },
    { id: '2', name: 'Sanjay Verma', specialty: 'Electrical', status: WorkerStatus.Busy, completedTasks: 15, avgResolutionTime: '2 hours' },
    { id: '3', name: 'Deepak Singh', specialty: 'Carpentry', status: WorkerStatus.Available, completedTasks: 8, avgResolutionTime: '5 hours' },
    { id: '4', name: 'Arjun Reddy', specialty: 'Plumbing', status: WorkerStatus.OnLeave, completedTasks: 10, avgResolutionTime: '4 hours' },
];

const StatusBadge: React.FC<{ status: WorkerStatus }> = ({ status }) => {
    const colorClasses = {
        [WorkerStatus.Available]: 'bg-green-100 text-green-700',
        [WorkerStatus.Busy]: 'bg-yellow-100 text-yellow-700',
        [WorkerStatus.OnLeave]: 'bg-gray-100 text-gray-700',
    };
    return <span className={`px-2 py-1 text-xs font-semibold rounded-full ${colorClasses[status]}`}>{status}</span>;
};

const WorkerPerformance: React.FC = () => {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-s-dark-blue">Worker Performance</h1>
                <p className="text-s-text-gray">Monitor worker activity and performance metrics.</p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b-2 border-gray-200">
                            <tr>
                                <th className="p-3 font-semibold text-s-text-gray text-sm">Worker Name</th>
                                <th className="p-3 font-semibold text-s-text-gray text-sm">Specialty</th>
                                <th className="p-3 font-semibold text-s-text-gray text-sm">Tasks This Month</th>
                                <th className="p-3 font-semibold text-s-text-gray text-sm">Avg. Resolution</th>
                                <th className="p-3 font-semibold text-s-text-gray text-sm">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockWorkers.map((worker) => (
                                <tr key={worker.id} className="border-b border-gray-100 hover:bg-gray-50">
                                    <td className="p-3 font-semibold text-s-dark-blue">{worker.name}</td>
                                    <td className="p-3 text-gray-600">{worker.specialty}</td>
                                    <td className="p-3 text-gray-600">{worker.completedTasks}</td>
                                    <td className="p-3 text-gray-600">{worker.avgResolutionTime}</td>
                                    <td className="p-3"><StatusBadge status={worker.status} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default WorkerPerformance;
