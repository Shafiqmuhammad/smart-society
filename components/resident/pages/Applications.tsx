import React from 'react';
import { Application, RequestStatus } from '../../../types';

const mockApplications: Application[] = [
    { id: '1', type: 'Move-out NOC', submittedDate: '2024-07-15', status: RequestStatus.Completed },
    { id: '2', type: 'Renovation Approval', submittedDate: '2024-06-01', status: RequestStatus.Completed },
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


const Applications: React.FC = () => {
    const inputStyles = "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-s-light-blue focus:outline-none";
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-s-dark-blue">Applications</h1>
                <p className="text-s-text-gray">Submit formal applications to the management.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                 <div className="lg:col-span-1 bg-white rounded-xl shadow-md p-6">
                    <h3 className="text-lg font-bold text-s-dark-blue mb-4">New Application</h3>
                    <form className="space-y-4">
                        <div>
                            <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">Application Type</label>
                            <select id="type" className={inputStyles}>
                                <option>Move-in NOC</option>
                                <option>Move-out NOC</option>
                                <option>Renovation Approval</option>
                                <option>Pet Registration</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="attachment" className="block text-sm font-medium text-gray-700 mb-1">Attach Document (optional)</label>
                            <input type="file" id="attachment" className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-s-light-gray file:text-s-dark-blue hover:file:bg-gray-200"/>
                        </div>
                        <button type="submit" className="w-full bg-s-dark-blue text-white font-bold py-2 px-4 rounded-lg hover:bg-s-blue transition-colors">
                            Submit Application
                        </button>
                    </form>
                </div>
                <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6">
                    <h3 className="text-lg font-bold text-s-dark-blue mb-4">Application History</h3>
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
                                {mockApplications.map((app) => (
                                    <tr key={app.id} className="border-b border-gray-100">
                                        <td className="py-4 px-4 font-semibold text-s-dark-blue">{app.type}</td>
                                        <td className="py-4 px-4 text-gray-600">{app.submittedDate}</td>
                                        <td className="py-4 px-4 text-gray-600">
                                            <StatusBadge status={app.status} />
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

export default Applications;
