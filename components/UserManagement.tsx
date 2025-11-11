import React from 'react';
import AccountOverview from './AccountOverview';
import RecentActivity from './RecentActivity';
import UserTable from './UserTable';

const UserManagement: React.FC = () => {
  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <div className="flex-grow">
        <UserTable />
      </div>
      <div className="w-full lg:w-80 lg:flex-shrink-0">
        <div className="space-y-6">
          <AccountOverview />
          <RecentActivity />
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
