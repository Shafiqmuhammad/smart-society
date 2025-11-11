import React from 'react';
import { Bill, BillStatus } from '../../types';

const mockBills: Bill[] = [
    { id: '1', month: 'Aug 2024', residentName: 'Rohan Sharma', houseNo: 'A-405', amount: 2500, dueDate: '2024-09-15', status: BillStatus.Due },
    { id: '2', month: 'Aug 2024', residentName: 'Priya Singh', houseNo: 'B-102', amount: 2450, dueDate: '2024-09-15', status: BillStatus.Due },
    { id: '3', month: 'Jul 2024', residentName: 'Rohan Sharma', houseNo: 'A-405', amount: 2500, dueDate: '2024-08-15', status: BillStatus.Paid },
    { id: '4', month: 'Jul 2024', residentName: 'Priya Singh', houseNo: 'B-102', amount: 2450, dueDate: '2024-08-15', status: BillStatus.Paid },
];

const StatusBadge: React.FC<{ status: BillStatus }> = ({ status }) => {
    const isPaid = status === BillStatus.Paid;
    return <span className={`px-2 py-1 text-xs font-semibold rounded-full ${isPaid ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{status}</span>;
};

const Financials: React.FC = () => {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-s-dark-blue">Financial Oversight</h1>
                <p className="text-s-text-gray">Track billing, payments, and overall financial health.</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                 <h3 className="text-lg font-bold text-s-dark-blue mb-4">August 2024 Summary</h3>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                    <div className="p-4 bg-blue-50 rounded-lg">
                        <p className="text-sm text-blue-600">Total Billed</p>
                        <p className="text-2xl font-bold text-blue-900">₹ 3,74,850</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                        <p className="text-sm text-green-600">Total Collected</p>
                        <p className="text-2xl font-bold text-green-900">₹ 3,10,200</p>
                    </div>
                    <div className="p-4 bg-red-50 rounded-lg">
                        <p className="text-sm text-red-600">Total Due</p>
                        <p className="text-2xl font-bold text-red-900">₹ 64,650</p>
                    </div>
                 </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-bold text-s-dark-blue mb-4">All Bills</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b-2 border-gray-200">
                            <tr>
                                <th className="p-3 font-semibold text-s-text-gray text-sm">Resident</th>
                                <th className="p-3 font-semibold text-s-text-gray text-sm">Bill For</th>
                                <th className="p-3 font-semibold text-s-text-gray text-sm">Amount</th>
                                <th className="p-3 font-semibold text-s-text-gray text-sm">Status</th>
                                <th className="p-3 font-semibold text-s-text-gray text-sm">Due Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockBills.map((bill) => (
                                <tr key={bill.id} className="border-b border-gray-100 hover:bg-gray-50">
                                    <td className="p-3 font-semibold text-s-dark-blue">{bill.residentName} ({bill.houseNo})</td>
                                    <td className="p-3 text-gray-600">{bill.month}</td>
                                    <td className="p-3 text-gray-600">₹ {bill.amount.toFixed(2)}</td>
                                    <td className="p-3"><StatusBadge status={bill.status} /></td>
                                    <td className="p-3 text-gray-600">{bill.dueDate}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Financials;
