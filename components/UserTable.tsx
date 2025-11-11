import React from 'react';
import { User, UserStatus, UserRole } from '../types';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const mockUsers: User[] = [
  { id: '1', name: 'Rohan Sharma', role: UserRole.Resident, houseNo: 'A-405', contact: '99123-45678', status: UserStatus.Active },
  { id: '2', name: 'Priya Singh', role: UserRole.Resident, houseNo: 'B-102', contact: '98765-43210', status: UserStatus.Active },
  { id: '3', name: 'Amit Patel', role: UserRole.Management, contact: '91234-56789', status: UserStatus.Active },
  { id: '4', name: 'Lakshmi Devi', role: UserRole.Resident, houseNo: 'C-301', contact: '99887-76655', status: UserStatus.Inactive },
  { id: '5', name: 'Ramesh Kumar', role: UserRole.Worker, contact: '87654-32109', status: UserStatus.Active },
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

const UserTable: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-s-dark-blue">User Management</h2>
          <p className="text-s-text-gray">Society user overview.</p>
        </div>
        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search"
              className="pl-10 pr-4 py-2 w-full md:w-auto border border-gray-300 rounded-lg focus:ring-2 focus:ring-s-light-blue focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b-2 border-gray-200">
            <tr>
              <th className="py-3 px-4 font-semibold text-s-text-gray text-sm">Name</th>
              <th className="py-3 px-4 font-semibold text-s-text-gray text-sm">Role</th>
              <th className="py-3 px-4 font-semibold text-s-text-gray text-sm">Unit/ID</th>
              <th className="py-3 px-4 font-semibold text-s-text-gray text-sm">Status</th>
              <th className="py-3 px-4 font-semibold text-s-text-gray text-sm">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockUsers.map((user) => (
              <tr key={user.id} className="border-b border-gray-100">
                <td className="py-4 px-4 font-semibold text-s-dark-blue">{user.name}</td>
                <td className="py-4 px-4 text-gray-600">{user.role}</td>
                <td className="py-4 px-4 text-gray-600">{user.houseNo || user.id}</td>
                <td className="py-4 px-4 text-gray-600">
                  <StatusBadge status={user.status} />
                </td>
                <td className="py-4 px-4 text-gray-600">
                  <a href="#" className="font-medium text-s-teal hover:underline">Track</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserTable;