import React from 'react';
import { Bill, BillStatus } from '../../../types';

const mockBills: Bill[] = [
    { id: '1', month: 'July 2024', amount: 2500, dueDate: '2024-08-15', status: BillStatus.Due },
    { id: '2', month: 'June 2024', amount: 2450, dueDate: '2024-07-15', status: BillStatus.Paid },
    { id: '3', month: 'May 2024', amount: 2450, dueDate: '2024-06-15', status: BillStatus.Paid },
    { id: '4', month: 'April 2024', amount: 2400, dueDate: '2024-05-15', status: BillStatus.Paid },
];

const StatusBadge: React.FC<{ status: BillStatus }> = ({ status }) => {
    const isPaid = status === BillStatus.Paid;
    return (
        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${isPaid ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {status}
        </span>
    );
};

const Bills: React.FC = () => {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-s-dark-blue">Bill Management</h1>
                <p className="text-s-text-gray">View your current and past bills.</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b-2 border-gray-200">
                            <tr>
                                <th className="py-3 px-4 font-semibold text-s-text-gray text-sm">Bill For</th>
                                <th className="py-3 px-4 font-semibold text-s-text-gray text-sm">Amount</th>
                                <th className="py-3 px-4 font-semibold text-s-text-gray text-sm">Due Date</th>
                                <th className="py-3 px-4 font-semibold text-s-text-gray text-sm">Status</th>
                                <th className="py-3 px-4 font-semibold text-s-text-gray text-sm">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockBills.map((bill) => (
                                <tr key={bill.id} className="border-b border-gray-100 hover:bg-gray-50">
                                    <td className="py-4 px-4 font-semibold text-s-dark-blue">{bill.month}</td>
                                    <td className="py-4 px-4 text-gray-600">₹ {bill.amount.toFixed(2)}</td>
                                    <td className="py-4 px-4 text-gray-600">{bill.dueDate}</td>
                                    <td className="py-4 px-4 text-gray-600">
                                        <StatusBadge status={bill.status} />
                                    </td>
                                    <td className="py-4 px-4 text-gray-600">
                                        {bill.status === BillStatus.Due ? (
                                            <button className="bg-s-teal text-white font-bold py-1 px-3 rounded-lg text-sm hover:bg-opacity-90 transition-colors">
                                                Pay Now
                                            </button>
                                        ) : (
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

export default Bills;
