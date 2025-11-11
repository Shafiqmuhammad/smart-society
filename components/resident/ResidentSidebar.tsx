import React from 'react';
import { HomeIcon, CurrencyDollarIcon, WrenchScrewdriverIcon, DocumentTextIcon, UserIcon } from '@heroicons/react/24/outline';

interface ResidentSidebarProps {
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

const ResidentSidebar: React.FC<ResidentSidebarProps> = ({ activePage, onNavigate }) => {
  const iconClass = "h-6 w-6";
  const navItems = [
    { id: 'dashboard', icon: <HomeIcon className={iconClass} />, label: 'Dashboard' },
    { id: 'bills', icon: <CurrencyDollarIcon className={iconClass} />, label: 'Bill Management' },
    { id: 'services', icon: <WrenchScrewdriverIcon className={iconClass} />, label: 'Service Requests' },
    { id: 'applications', icon: <DocumentTextIcon className={iconClass} />, label: 'Applications' },
    { id: 'profile', icon: <UserIcon className={iconClass} />, label: 'Profile Management' },
  ];

  return (
    <aside className="w-64 bg-s-dark-blue text-white flex-col p-4 hidden lg:flex">
      <div className="flex items-center mb-8 px-2">
        <h1 className="text-xl font-bold ml-3">Resident Portal</h1>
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

export default ResidentSidebar;
