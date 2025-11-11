import React from 'react';
import { ShieldCheckIcon, UsersIcon, ClipboardDocumentListIcon, DocumentMagnifyingGlassIcon, BuildingOffice2Icon } from '@heroicons/react/24/outline';

interface AdminSidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

const NavItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean; onClick: () => void; }> = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
      active ? 'bg-s-light-blue text-white' : 'text-s-light-gray hover:bg-s-blue hover:text-white'
    }`}
  >
    {icon}
    <span className="ml-3">{label}</span>
  </button>
);

const AdminSidebar: React.FC<AdminSidebarProps> = ({ activePage, onNavigate }) => {
  const iconClass = "h-6 w-6";
  const navItems = [
    { id: 'dashboard', icon: <ShieldCheckIcon className={iconClass} />, label: 'Admin Dashboard' },
    { id: 'users', icon: <UsersIcon className={iconClass} />, label: 'Global Users' },
    { id: 'servicerequests', icon: <ClipboardDocumentListIcon className={iconClass} />, label: 'Master Service Log' },
    { id: 'applications', icon: <ClipboardDocumentListIcon className={iconClass} />, label: 'Master Application Log' },
    { id: 'audit', icon: <DocumentMagnifyingGlassIcon className={iconClass} />, label: 'Audit Trail' },
  ];

  return (
    <aside className="w-64 bg-s-dark-blue text-white flex-col p-4 hidden lg:flex">
      <div className="flex items-center mb-8 px-2">
        <div className="bg-s-teal p-2 rounded-lg">
          <BuildingOffice2Icon className="h-6 w-6 text-white"/>
        </div>
        <h1 className="text-xl font-bold ml-3">SmartSociety</h1>
      </div>
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <NavItem 
            key={item.id} 
            icon={item.icon} 
            label={item.label} 
            active={activePage === item.id}
            onClick={() => onNavigate(item.id)}
          />
        ))}
      </nav>
    </aside>
  );
};

export default AdminSidebar;
