
import React from 'react';
import { BuildingOffice2Icon } from '@heroicons/react/24/solid';

interface LandingHeaderProps {
  onLoginClick: () => void;
}

const LandingHeader: React.FC<LandingHeaderProps> = ({ onLoginClick }) => {
  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <a href="#" className="flex-shrink-0 flex items-center cursor-pointer">
              <div className="bg-s-teal p-2 rounded-lg">
                <BuildingOffice2Icon className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold ml-3 text-s-dark-blue">SmartSociety</span>
            </a>
          </div>
          <div className="flex items-center">
            <div className="hidden md:block">
                <a href="#features" className="text-s-dark-blue hover:text-s-teal px-3 py-2 rounded-md text-sm font-medium">Features</a>
                <a href="#about" className="text-s-dark-blue hover:text-s-teal px-3 py-2 rounded-md text-sm font-medium">About</a>
                <a href="#contact" className="text-s-dark-blue hover:text-s-teal px-3 py-2 rounded-md text-sm font-medium">Contact</a>
            </div>
            <button
              onClick={onLoginClick}
              className="ml-4 bg-s-dark-blue text-white font-semibold py-2 px-4 rounded-lg hover:bg-s-blue transition-colors duration-300"
            >
              Login
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default LandingHeader;