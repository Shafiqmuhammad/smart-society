import React, { useState } from 'react';
import { ServiceRequest, RequestStatus } from '../../../types';
import { CheckCircleIcon } from '@heroicons/react/24/solid';

// FIX: Corrected syntax errors in object literals. Replaced stray single quotes with commas.
const mockServiceLogs: ServiceRequest[] = [
    { id: '1', type: 'Plumbing', residentName: 'Priya Singh', houseNo: 'B-102', submittedDate: '2024-08-08', status: RequestStatus.Submitted },
    { id: '2', type: 'Electrical', residentName: 'Anil Mehta', houseNo: 'D-110', submittedDate: '2024-08-07', status: RequestStatus.Assigned, workerId: '2' },
    { id: '3', type: 'Pest Control', residentName: 'Sunita Rao', houseNo: 'A-101', submittedDate: '2024-08-05', status: RequestStatus.InProgress, workerId: '3' },
    { id: '4', type: 'Carpentry', residentName: 'Rohan Sharma', houseNo: 'A-405', submittedDate: '2024-08-01', status: RequestStatus.Completed, verified: false },
    { id: '5', type: 'Plumbing', residentName: 'Vijay Kumar', houseNo: 'C-204', submittedDate: '2024-07-28', status: RequestStatus.Completed, verified: true },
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

const MasterServiceLog: React.FC = () => {
    const [requests, setRequests] = useState(mockServiceLogs);

    const handleVerify = (id: string) => {
        setRequests(requests.map(req => req.id === id ? { ...req, verified: true } : req));
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-s-dark-blue">Master Service Log</h1>
                <p className="text-s-text-gray">A complete record of all service requests filed in the society.</p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b-2 border-gray-200">
                            <tr>
                                <th className="p-3 font-semibold text-s-text-gray text-sm">Resident</th>
                                <th className="p-3 font-semibold text-s-text-gray text-sm">Request Type</th>
                                <th className="p-3 font-semibold text-s-text-gray text-sm">Date</th>
                                <th className="p-3 font-semibold text-s-text-gray text-sm">Status</th>
                                <th className="p-3 font-semibold text-s-text-gray text-sm">Admin Verification</th>
                            </tr>
                        </thead>
                        <tbody>
                            {requests.map((req) => (
                                <tr key={req.id} className="border-b border-gray-100 hover:bg-gray-50">
                                    <td className="p-3 font-semibold text-s-dark-blue">{req.residentName} ({req.houseNo})</td>
                                    <td className="p-3 text-gray-600">{req.type}</td>
                                    <td className="p-3 text-gray-600">{req.submittedDate}</td>
                                    <td className="p-3"><StatusBadge status={req.status} /></td>
                                    <td className="p-3">
                                        {req.status === RequestStatus.Completed && !req.verified && (
                                            <button 
                                                onClick={() => handleVerify(req.id)}
                                                className="bg-s-green text-white text-xs font-bold py-1 px-3 rounded-lg hover:bg-opacity-90">
                                                Verify
                                            </button>
                                        )}
                                        {req.verified && (
                                             <span className="flex items-center text-xs font-semibold text-s-green">
                                                <CheckCircleIcon className="h-4 w-4 mr-1" /> Verified
                                            </span>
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

export default MasterServiceLog;