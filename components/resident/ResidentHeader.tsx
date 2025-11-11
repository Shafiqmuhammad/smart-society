import React from 'react';
import { BuildingOffice2Icon, UserCircleIcon, ArrowRightOnRectangleIcon, BellIcon } from '@heroicons/react/24/outline';

interface ResidentHeaderProps {
  onLogout: () => void;
  onLogoClick: () => void;
}

const ResidentHeader: React.FC<ResidentHeaderProps> = ({ onLogout, onLogoClick }) => {
  return (
    <header className="bg-white shadow-sm p-4 flex justify-between items-center sticky top-0 z-10">
      <div onClick={onLogoClick} className="flex items-center cursor-pointer">
        <div className="bg-s-teal p-2 rounded-lg">
          <BuildingOffice2Icon className="h-6 w-6 text-white"/>
        </div>
        <h1 className="text-xl font-bold ml-3 text-s-dark-blue hidden sm:block">SmartSociety</h1>
      </div>
      <div className="flex items-center space-x-4">
        <button className="relative text-gray-500 hover:text-s-dark-blue">
          <BellIcon className="h-6 w-6" />
          <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">3</span>
        </button>
        <div className="h-6 border-l border-gray-300"></div>
        <div className="flex items-center space-x-2">
            <UserCircleIcon className="h-8 w-8 text-gray-500" />
            <div>
              <p className="text-sm font-semibold text-s-dark-blue">Rohan Sharma</p>
              <p className="text-xs text-s-text-gray">A-405</p>
            </div>
        </div>
        <button onClick={onLogout} className="flex items-center text-sm text-gray-600 hover:text-s-dark-blue" aria-label="Logout">
          <ArrowRightOnRectangleIcon className="h-6 w-6" />
        </button>
      </div>
    </header>
  );
};

export default ResidentHeader;
