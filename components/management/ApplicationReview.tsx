import React from 'react';
import { Application, RequestStatus } from '../../types';

const mockApplications: Application[] = [
    { id: '1', type: 'Move-out NOC', residentName: 'Rohan Sharma', houseNo: 'A-405', submittedDate: '2024-08-05', status: RequestStatus.Submitted },
    { id: '2', type: 'Renovation Approval', residentName: 'Priya Singh', houseNo: 'B-102', submittedDate: '2024-08-02', status: RequestStatus.Submitted },
    { id: '3', type: 'Pet Registration', residentName: 'Suresh Kumar', houseNo: 'C-301', submittedDate: '2024-07-28', status: RequestStatus.Submitted },
    { id: '4', type: 'Move-in NOC', residentName: 'Anjali Verma', houseNo: 'A-210', submittedDate: '2024-07-25', status: RequestStatus.Completed },
];

const StatusBadge: React.FC<{ status: RequestStatus }> = ({ status }) => {
    const colorClasses = {
        [RequestStatus.Submitted]: 'bg-blue-100 text-blue-700',
        [RequestStatus.InProgress]: 'bg-yellow-100 text-yellow-700',
        [RequestStatus.Completed]: 'bg-green-100 text-green-700',
        [RequestStatus.Rejected]: 'bg-red-100 text-red-700',
        [RequestStatus.Assigned]: 'bg-purple-100 text-purple-700',
    };
    return <span className={`px-2 py-1 text-xs font-semibold rounded-full ${colorClasses[status]}`}>{status}</span>;
};

const ApplicationReview: React.FC = () => {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-s-dark-blue">Application Review</h1>
                <p className="text-s-text-gray">Review and respond to resident applications.</p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b-2 border-gray-200">
                            <tr>
                                <th className="p-3 font-semibold text-s-text-gray text-sm">Resident</th>
                                <th className="p-3 font-semibold text-s-text-gray text-sm">Application Type</th>
                                <th className="p-3 font-semibold text-s-text-gray text-sm">Date</th>
                                <th className="p-3 font-semibold text-s-text-gray text-sm">Status</th>
                                <th className="p-3 font-semibold text-s-text-gray text-sm">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockApplications.map((app) => (
                                <tr key={app.id} className="border-b border-gray-100 hover:bg-gray-50">
                                    <td className="p-3 font-semibold text-s-dark-blue">{app.residentName} ({app.houseNo})</td>
                                    <td className="p-3 text-gray-600">{app.type}</td>
                                    <td className="p-3 text-gray-600">{app.submittedDate}</td>
                                    <td className="p-3"><StatusBadge status={app.status} /></td>
                                    <td className="p-3">
                                        {app.status === RequestStatus.Submitted && (
                                            <div className="flex gap-2">
                                                <button className="bg-s-green text-white text-xs font-bold py-1 px-3 rounded-lg hover:bg-opacity-90">Approve</button>
                                                <button className="bg-red-500 text-white text-xs font-bold py-1 px-3 rounded-lg hover:bg-opacity-90">Reject</button>
                                            </div>
                                        )}
                                        {app.status !== RequestStatus.Submitted && (
                                            <a href="#" className="font-medium text-s-light-blue hover:underline text-sm">View Details</a>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ApplicationReview;
