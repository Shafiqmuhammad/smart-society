import React from 'react';
import { BuildingOffice2Icon, UsersIcon, WrenchScrewdriverIcon, DocumentTextIcon, ChartBarIcon, CreditCardIcon, BriefcaseIcon } from '@heroicons/react/24/outline';

interface SidebarProps {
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

const Sidebar: React.FC<SidebarProps> = ({ activePage, onNavigate }) => {
  const iconClass = "h-6 w-6";
  const navItems = [
    { id: 'dashboard', icon: <BuildingOffice2Icon className={iconClass} />, label: 'Dashboard' },
    { id: 'users', icon: <UsersIcon className={iconClass} />, label: 'Users' },
    { id: 'servicerequests', icon: <WrenchScrewdriverIcon className={iconClass} />, label: 'Service Requests' },
    { id: 'applications', icon: <DocumentTextIcon className={iconClass} />, label: 'Applications' },
    { id: 'workers', icon: <BriefcaseIcon className={iconClass} />, label: 'Workers' },
    { id: 'financials', icon: <CreditCardIcon className={iconClass} />, label: 'Financials' },
    { id: 'reports', icon: <ChartBarIcon className={iconClass} />, label: 'Reports' },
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

export default Sidebar;
