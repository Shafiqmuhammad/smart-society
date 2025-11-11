import React from 'react';

const ResidentFooter: React.FC = () => {
  return (
    <footer className="bg-white p-4 text-center text-sm text-s-text-gray border-t">
      &copy; {new Date().getFullYear()} SmartSociety. All rights reserved.
    </footer>
  );
};

export default ResidentFooter;
