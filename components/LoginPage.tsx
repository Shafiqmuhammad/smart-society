import React, { useState } from 'react';
import { BuildingOffice2Icon, ArrowLeftIcon } from '@heroicons/react/24/solid';

type Portal = 'resident' | 'management' | 'admin';

interface LoginPageProps {
  onLogin: (portal: Portal) => void;
  onBackToHome: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onBackToHome }) => {
  const [activeTab, setActiveTab] = useState<Portal>('resident');

  const inputStyles = "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-s-light-blue focus:outline-none transition-shadow";
  const buttonStyles = "w-full bg-s-dark-blue text-white font-bold py-2 px-4 rounded-lg hover:bg-s-blue transition-colors duration-300 shadow-md";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 font-sans p-4 bg-cover bg-center" style={{backgroundImage: "linear-gradient(rgba(240, 242, 245, 0.8), rgba(240, 242, 245, 0.8)), url('https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=1992&auto=format&fit=crop')"}}>
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 space-y-6 animate-fade-in relative">
        <button onClick={onBackToHome} className="absolute top-4 left-4 text-s-text-gray hover:text-s-dark-blue transition-colors" aria-label="Back to home">
            <ArrowLeftIcon className="h-6 w-6" />
        </button>
        <div className="text-center pt-8">
            <div className="inline-block bg-s-teal p-3 rounded-full mb-4">
                <BuildingOffice2Icon className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-s-dark-blue">SmartSociety Portal</h1>
            <p className="text-s-text-gray">Welcome back! Please sign in.</p>
        </div>

        <div>
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('resident')}
              className={`flex-1 py-2 text-sm font-medium ${activeTab === 'resident' ? 'border-b-2 border-s-teal text-s-teal' : 'text-s-text-gray'}`}
            >
              Resident
            </button>
            <button
              onClick={() => setActiveTab('management')}
              className={`flex-1 py-2 text-sm font-medium ${activeTab === 'management' ? 'border-b-2 border-s-teal text-s-teal' : 'text-s-text-gray'}`}
            >
              Management
            </button>
            <button
              onClick={() => setActiveTab('admin')}
              className={`flex-1 py-2 text-sm font-medium ${activeTab === 'admin' ? 'border-b-2 border-s-teal text-s-teal' : 'text-s-text-gray'}`}
            >
              Admin
            </button>
          </div>
        </div>

        {activeTab === 'resident' && (
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onLogin('resident'); }}>
            <input type="text" placeholder="House No." className={inputStyles} defaultValue="A-405" />
            <input type="text" placeholder="User ID" className={inputStyles} defaultValue="R-SHARMA" />
            <input type="password" placeholder="Password" className={inputStyles} defaultValue="password" />
            <button type="submit" className={buttonStyles}>
              Login as Resident
            </button>
          </form>
        )}

        {activeTab === 'management' && (
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onLogin('management'); }}>
            <input type="text" placeholder="Management ID" className={inputStyles} defaultValue="MANAGER-01" />
            <input type="password" placeholder="Password" className={inputStyles} defaultValue="password" />
            <button type="submit" className={buttonStyles}>
              Login as Management
            </button>
          </form>
        )}
        
        {activeTab === 'admin' && (
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onLogin('admin'); }}>
                <input type="text" placeholder="Admin ID" className={inputStyles} defaultValue="SUPER-ADMIN" />
                <input type="password" placeholder="Password" className={inputStyles} defaultValue="password" />
                <button type="submit" className={buttonStyles}>
                Login as Admin
                </button>
            </form>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
