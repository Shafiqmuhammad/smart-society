import React, { useState } from 'react';
import AdminSidebar from './admin/AdminSidebar';
import AdminHeader from './admin/AdminHeader';
import AdminDashboard from './admin/pages/AdminDashboard';
import AuditTrail from './admin/pages/AuditTrail';
import GlobalUserManagement from './admin/pages/GlobalUserManagement';
import MasterServiceLog from './admin/pages/MasterServiceLog';
import MasterApplicationLog from './admin/pages/MasterApplicationLog';

const AdminPortal: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const [page, setPage] = useState('dashboard');
  const navigate = (pageName: string) => setPage(pageName);

  const renderPage = () => {
      switch(page) {
          case 'dashboard': return <AdminDashboard />;
          case 'audit': return <AuditTrail />;
          case 'users': return <GlobalUserManagement />;
          case 'servicerequests': return <MasterServiceLog />;
          case 'applications': return <MasterApplicationLog />;
          default: return <AdminDashboard />;
      }
  };

  return (
    <div className="flex min-h-screen bg-[#f0f2f5] font-sans">
      <AdminSidebar activePage={page} onNavigate={navigate} />
      <div className="flex flex-col flex-1 w-0">
          <AdminHeader onLogout={onLogout} />
          <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
              {renderPage()}
          </main>
      </div>
    </div>
  );
};

export default AdminPortal;