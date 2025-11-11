import React from 'react';
import { Application, RequestStatus } from '../../../types';

const mockAllApplications: Application[] = [
    { id: '1', type: 'Move-out NOC', residentName: 'Rohan Sharma', houseNo: 'A-405', submittedDate: '2024-08-05', status: RequestStatus.Submitted },
    { id: '2', type: 'Renovation Approval', residentName: 'Priya Singh', houseNo: 'B-102', submittedDate: '2024-08-02', status: RequestStatus.InProgress },
    { id: '3', type: 'Pet Registration', residentName: 'Suresh Kumar', houseNo: 'C-301', submittedDate: '2024-07-28', status: RequestStatus.Rejected },
    { id: '4', type: 'Move-in NOC', residentName: 'Anjali Verma', houseNo: 'A-210', submittedDate: '2024-07-25', status: RequestStatus.Completed },
];

const StatusBadge: React.FC<{ status: RequestStatus }> = ({ status }) => {
    const colorClasses: { [key in RequestStatus]: string } = {
        [RequestStatus.Submitted]: 'bg-blue-100 text-blue-700',
        [RequestStatus.InProgress]: 'bg-yellow-100 text-yellow-700',
        [RequestStatus.Completed]: 'bg-green-100 text-green-700',
        [RequestStatus.Rejected]: 'bg-red-100 text-red-700',
        [RequestStatus.Assigned]: 'bg-purple-100 text-purple-700',
    };
    return <span className={`px-2 py-1 text-xs font-semibold rounded-full ${colorClasses[status]}`}>{status}</span>;
};

const MasterApplicationLog: React.FC = () => {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-s-dark-blue">Master Application Log</h1>
                <p className="text-s-text-gray">A complete record of all formal applications submitted by residents.</p>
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
                            {mockAllApplications.map((app) => (
                                <tr key={app.id} className="border-b border-gray-100 hover:bg-gray-50">
                                    <td className="p-3 font-semibold text-s-dark-blue">{app.residentName} ({app.houseNo})</td>
                                    <td className="p-3 text-gray-600">{app.type}</td>
                                    <td className="p-3 text-gray-600">{app.submittedDate}</td>
                                    <td className="p-3"><StatusBadge status={app.status} /></td>
                                    <td className="p-3">
                                        <a href="#" className="font-medium text-s-light-blue hover:underline text-sm">View Details</a>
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

export default MasterApplicationLog;
