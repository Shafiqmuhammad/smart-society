import React from 'react';
import { AuditLog } from '../../../types';

const mockAuditLogs: AuditLog[] = [
    { id: '1', timestamp: '2024-08-08 10:15:23', user: 'Amit Patel', role: 'Management', action: 'Approve Application', details: 'Approved Move-out NOC for Rohan Sharma (A-405)' },
    { id: '2', timestamp: '2024-08-08 09:30:05', user: 'Sanjay Verma', role: 'Worker', action: 'Update Request Status', details: 'Service request #SR-2024-087 changed to "Completed"' },
    { id: '3', timestamp: '2024-08-07 18:05:11', user: 'Rohan Sharma', role: 'Resident', action: 'Submit Service Request', details: 'New Plumbing request submitted' },
    { id: '4', timestamp: '2024-08-07 14:20:45', user: 'Super Admin', role: 'Admin', action: 'Create User', details: 'New management user "MANAGER-03" created' },
    { id: '5', timestamp: '2024-08-07 11:00:00', user: 'Amit Patel', role: 'Management', action: 'Assign Worker', details: 'Assigned Ramesh Kumar to request #SR-2024-086' },
];

const AuditTrail: React.FC = () => {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-s-dark-blue">Audit Trail</h1>
                <p className="text-s-text-gray">Detailed logs for all critical actions and data changes.</p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b-2 border-gray-200">
                            <tr>
                                <th className="p-3 font-semibold text-s-text-gray text-sm">Timestamp</th>
                                <th className="p-3 font-semibold text-s-text-gray text-sm">User (Role)</th>
                                <th className="p-3 font-semibold text-s-text-gray text-sm">Action</th>
                                <th className="p-3 font-semibold text-s-text-gray text-sm">Details</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockAuditLogs.map((log) => (
                                <tr key={log.id} className="border-b border-gray-100 hover:bg-gray-50">
                                    <td className="p-3 text-gray-600 whitespace-nowrap">{log.timestamp}</td>
                                    <td className="p-3 font-semibold text-s-dark-blue">{log.user} <span className="text-xs text-s-text-gray">({log.role})</span></td>
                                    <td className="p-3 text-gray-600">{log.action}</td>
                                    <td className="p-3 text-gray-600">{log.details}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AuditTrail;
