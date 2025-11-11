import React from 'react';
import { ServiceRequest, RequestStatus } from '../../../types';

const mockRequests: ServiceRequest[] = [
    { id: '1', type: 'Plumbing', submittedDate: '2024-08-01', status: RequestStatus.InProgress },
    { id: '2', type: 'Electrical', submittedDate: '2024-07-20', status: RequestStatus.Completed },
    { id: '3', type: 'Pest Control', submittedDate: '2024-07-10', status: RequestStatus.Completed },
];

const StatusBadge: React.FC<{ status: RequestStatus }> = ({ status }) => {
    const colorClasses = {
        [RequestStatus.Submitted]: 'bg-blue-100 text-blue-700',
        [RequestStatus.InProgress]: 'bg-yellow-100 text-yellow-700',
        [RequestStatus.Completed]: 'bg-green-100 text-green-700',
        [RequestStatus.Rejected]: 'bg-red-100 text-red-700',
    };
    return (
        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${colorClasses[status]}`}>
            {status}
        </span>
    );
};

const Services: React.FC = () => {
    const inputStyles = "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-s-light-blue focus:outline-none";
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-s-dark-blue">Service Requests</h1>
                <p className="text-s-text-gray">Lodge new requests and track existing ones.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1 bg-white rounded-xl shadow-md p-6">
                    <h3 className="text-lg font-bold text-s-dark-blue mb-4">New Request</h3>
                    <form className="space-y-4">
                        <div>
                            <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">Request Type</label>
                            <select id="type" className={inputStyles}>
                                <option>Plumbing</option>
                                <option>Electrical</option>
                                <option>Carpentry</option>
                                <option>Pest Control</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                            <textarea id="description" rows={4} className={inputStyles} placeholder="Please describe the issue in detail..."></textarea>
                        </div>
                        <button type="submit" className="w-full bg-s-dark-blue text-white font-bold py-2 px-4 rounded-lg hover:bg-s-blue transition-colors">
                            Submit Request
                        </button>
                    </form>
                </div>

                <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6">
                    <h3 className="text-lg font-bold text-s-dark-blue mb-4">Request History</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="border-b-2 border-gray-200">
                                <tr>
                                    <th className="py-3 px-4 font-semibold text-s-text-gray text-sm">Type</th>
                                    <th className="py-3 px-4 font-semibold text-s-text-gray text-sm">Date</th>
                                    <th className="py-3 px-4 font-semibold text-s-text-gray text-sm">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {mockRequests.map((req) => (
                                    <tr key={req.id} className="border-b border-gray-100">
                                        <td className="py-4 px-4 font-semibold text-s-dark-blue">{req.type}</td>
                                        <td className="py-4 px-4 text-gray-600">{req.submittedDate}</td>
                                        <td className="py-4 px-4 text-gray-600">
                                            <StatusBadge status={req.status} />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Services;
