import React, { useState } from 'react';
import ResidentSidebar from './ResidentSidebar';
import ResidentHeader from './ResidentHeader';
import ResidentFooter from './ResidentFooter';
import Dashboard from './pages/Dashboard';
import Bills from './pages/Bills';
import Services from './pages/Services';
import Applications from './pages/Applications';
import Profile from './pages/Profile';

const ResidentPortal: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
    const [page, setPage] = useState('dashboard');
    const navigate = (pageName: string) => setPage(pageName);

    const renderPage = () => {
        switch(page) {
            case 'dashboard': return <Dashboard />;
            case 'bills': return <Bills />;
            case 'services': return <Services />;
            case 'applications': return <Applications />;
            case 'profile': return <Profile />;
            default: return <Dashboard />;
        }
    };

    return (
        <div className="flex min-h-screen bg-[#f0f2f5] font-sans">
            <ResidentSidebar activePage={page} onNavigate={navigate} />
            <div className="flex flex-col flex-1 w-0">
                <ResidentHeader onLogout={onLogout} onLogoClick={() => navigate('dashboard')} />
                <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
                    {renderPage()}
                </main>
                <ResidentFooter />
            </div>
        </div>
    );
};

export default ResidentPortal;
