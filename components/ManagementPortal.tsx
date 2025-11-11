import React, { useState } from 'react';
import Sidebar from './Sidebar';
import ManagementHeader from './ManagementHeader';
import Dashboard from './management/Dashboard';
import UserManagement from './UserManagement';
import ApplicationReview from './management/ApplicationReview';
import Financials from './management/Financials';
import WorkerPerformance from './management/WorkerPerformance';
import ServiceRequests from './management/ServiceRequests';
import Reports from './management/Reports';


const ManagementPortal: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const [page, setPage] = useState('dashboard');
  const navigate = (pageName: string) => setPage(pageName);

  const renderPage = () => {
      switch(page) {
          case 'dashboard': return <Dashboard />;
          case 'users': return <UserManagement />;
          case 'applications': return <ApplicationReview />;
          case 'financials': return <Financials />;
          case 'workers': return <WorkerPerformance />;
          case 'servicerequests': return <ServiceRequests />;
          case 'reports': return <Reports />;
          default: return <Dashboard />;
      }
  };

  return (
    <div className="flex min-h-screen bg-[#f0f2f5] font-sans">
      <Sidebar activePage={page} onNavigate={navigate} />
      <div className="flex flex-col flex-1 w-0">
          <ManagementHeader onLogout={onLogout} />
          <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
              {renderPage()}
          </main>
      </div>
    </div>
  );
};

export default ManagementPortal;
