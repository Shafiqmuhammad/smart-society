import React, { useState } from 'react';
import { User, UserStatus, UserRole } from '../../../types';
import { MagnifyingGlassIcon, PlusIcon } from '@heroicons/react/24/outline';

const mockAllUsers: User[] = [
  { id: 'ADM-01', name: 'Super Admin', role: UserRole.Admin, contact: '99999-99999', status: UserStatus.Active },
  { id: 'MGT-01', name: 'Amit Patel', role: UserRole.Management, contact: '91234-56789', status: UserStatus.Active },
  { id: 'RES-01', name: 'Rohan Sharma', role: UserRole.Resident, houseNo: 'A-405', contact: '99123-45678', status: UserStatus.Active },
  { id: 'RES-02', name: 'Priya Singh', role: UserRole.Resident, houseNo: 'B-102', contact: '98765-43210', status: UserStatus.Active },
  { id: 'WRK-01', name: 'Ramesh Kumar', role: UserRole.Worker, contact: '87654-32109', status: UserStatus.Active },
  { id: 'RES-03', name: 'Lakshmi Devi', role: UserRole.Resident, houseNo: 'C-301', contact: '99887-76655', status: UserStatus.Inactive },
  { id: 'MGT-02', name: 'Sunita Sharma', role: UserRole.Management, contact: '90000-11111', status: UserStatus.Inactive },
];


const StatusBadge: React.FC<{ status: UserStatus }> = ({ status }) => {
  const isActive = status === UserStatus.Active;
  return (
    <div className="flex items-center">
      <span className={`h-2.5 w-2.5 rounded-full mr-2 ${isActive ? 'bg-green-500' : 'bg-gray-400'}`}></span>
      <span>{status}</span>
    </div>
  );
};

const GlobalUserManagement: React.FC = () => {
    const [users, setUsers] = useState(mockAllUsers);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-s-dark-blue">Global User Management</h1>
                <p className="text-s-text-gray">Create, manage, and oversee all user accounts across the platform.</p>
            </div>
             <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                    <div className="relative">
                        <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by name, role, or ID"
                            className="pl-10 pr-4 py-2 w-full md:w-64 border border-gray-300 rounded-lg focus:ring-2 focus:ring-s-light-blue focus:outline-none"
                        />
                    </div>
                    <button className="mt-4 md:mt-0 w-full md:w-auto flex items-center justify-center bg-s-teal text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90 transition-colors">
                        <PlusIcon className="h-5 w-5 mr-2" />
                        Add New User
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                    <thead className="border-b-2 border-gray-200">
                        <tr>
                        <th className="py-3 px-4 font-semibold text-s-text-gray text-sm">Name</th>
                        <th className="py-3 px-4 font-semibold text-s-text-gray text-sm">User ID</th>
                        <th className="py-3 px-4 font-semibold text-s-text-gray text-sm">Role</th>
                        <th className="py-3 px-4 font-semibold text-s-text-gray text-sm">Contact</th>
                        <th className="py-3 px-4 font-semibold text-s-text-gray text-sm">Status</th>
                        <th className="py-3 px-4 font-semibold text-s-text-gray text-sm">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                        <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-4 px-4 font-semibold text-s-dark-blue">{user.name} {user.houseNo && `(${user.houseNo})`}</td>
                            <td className="py-4 px-4 text-gray-600">{user.id}</td>
                            <td className="py-4 px-4 text-gray-600">{user.role}</td>
                            <td className="py-4 px-4 text-gray-600">{user.contact}</td>
                            <td className="py-4 px-4 text-gray-600">
                            <StatusBadge status={user.status} />
                            </td>
                            <td className="py-4 px-4 text-gray-600">
                                <div className="flex gap-2">
                                    <button className="font-medium text-s-light-blue hover:underline text-sm">Edit</button>
                                    <span className="text-gray-300">|</span>
                                    <button className="font-medium text-s-teal hover:underline text-sm">
                                        {user.status === UserStatus.Active ? 'Deactivate' : 'Activate'}
                                    </button>
                                </div>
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

export default GlobalUserManagement;
