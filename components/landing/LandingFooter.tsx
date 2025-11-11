
import React from 'react';
import { BuildingOffice2Icon } from '@heroicons/react/24/solid';

const LandingFooter: React.FC = () => {
  return (
    <footer className="bg-s-dark-blue text-s-light-gray">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex justify-center md:order-1">
            <a href="#" className="flex items-center">
              <div className="bg-s-teal p-2 rounded-lg">
                <BuildingOffice2Icon className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold ml-3 text-white">SmartSociety</span>
            </a>
          </div>
          <div className="mt-8 md:mt-0 md:order-2 flex justify-center space-x-6">
            <a href="#about" className="hover:text-white">About</a>
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>
        </div>
        <div className="mt-8 border-t border-s-blue pt-8">
          <p className="text-center text-base">&copy; {new Date().getFullYear()} SmartSociety. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default LandingFooter;