
import React from 'react';
import LandingHeader from './LandingHeader';
import LandingFooter from './LandingFooter';
import { ArrowRightIcon, BellAlertIcon, ChartBarIcon, CurrencyDollarIcon, UserGroupIcon, WrenchScrewdriverIcon, BuildingOffice2Icon, HeartIcon } from '@heroicons/react/24/outline';

interface LandingPageProps {
  onNavigateToLogin: () => void;
}

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
        <div className="flex items-center justify-center h-12 w-12 rounded-full bg-s-teal text-white mb-4">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-s-dark-blue mb-2">{title}</h3>
        <p className="text-s-text-gray">{description}</p>
    </div>
);

const LandingPage: React.FC<LandingPageProps> = ({ onNavigateToLogin }) => {
  const iconClass = "h-6 w-6";
  return (
    <div className="bg-gray-50 font-sans">
      <LandingHeader onLoginClick={onNavigateToLogin} />

      <main>
        {/* Hero Section */}
        <section className="relative text-center py-20 md:py-32 px-4 bg-cover bg-center" style={{backgroundImage: "linear-gradient(rgba(13, 27, 42, 0.7), rgba(13, 27, 42, 0.7)), url('https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070&auto=format&fit=crop')"}}>
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
                    Experience Smarter Community Living
                </h1>
                <p className="text-lg md:text-xl text-s-light-gray mb-8">
                    SmartSociety streamlines communication and management for a seamless, connected, and efficient residential experience.
                </p>
                <button 
                    onClick={onNavigateToLogin}
                    className="bg-s-teal text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-opacity-90 transition-transform duration-300 transform hover:scale-105 inline-flex items-center"
                >
                    Portal Login <ArrowRightIcon className="h-5 w-5 ml-2" />
                </button>
            </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 px-4 bg-gray-50">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-s-dark-blue">Everything You Need in One Place</h2>
                    <p className="text-lg text-s-text-gray mt-2">Powerful tools for both residents and management.</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <FeatureCard 
                        icon={<CurrencyDollarIcon className={iconClass} />}
                        title="Bill Management"
                        description="Residents can effortlessly pay bills and view payment history. Management can track collections and financials."
                    />
                    <FeatureCard 
                        icon={<WrenchScrewdriverIcon className={iconClass} />}
                        title="Service Requests"
                        description="Submit and track maintenance requests in real-time. Management can assign workers and monitor resolution."
                    />
                    <FeatureCard 
                        icon={<BellAlertIcon className={iconClass} />}
                        title="Community Updates"
                        description="Stay informed with instant notices and announcements from the management."
                    />
                    <FeatureCard 
                        icon={<UserGroupIcon className={iconClass} />}
                        title="User Management"
                        description="A centralized system for management to oversee all resident and worker accounts."
                    />
                    <FeatureCard 
                        icon={<ChartBarIcon className={iconClass} />}
                        title="Reporting & Analytics"
                        description="Generate insightful reports on financials, operations, and performance for data-driven decisions."
                    />
                     <FeatureCard 
                        icon={<ArrowRightIcon className={iconClass} />}
                        title="Application Submission"
                        description="Residents can easily submit formal requests like NOCs, and management can review and approve them online."
                    />
                </div>
            </div>
        </section>

        {/* About Us Section */}
        <section id="about" className="py-20 px-4 bg-white">
            <div className="max-w-4xl mx-auto text-center">
                <div className="inline-block bg-s-teal p-3 rounded-full mb-4">
                    <BuildingOffice2Icon className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-s-dark-blue">About SmartSociety</h2>
                <p className="text-lg text-s-text-gray mt-4 leading-relaxed">
                    SmartSociety was founded with a simple mission: to enhance the quality of community living through technology. We believe in creating transparent, efficient, and harmonious environments where residents feel connected and management feels empowered. Our platform is designed to bridge the communication gap, automate tedious tasks, and provide valuable insights to build a better, smarter community for everyone.
                </p>
            </div>
        </section>

        {/* Contact Us Section */}
        <section id="contact" className="py-20 px-4 bg-gray-50">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-s-dark-blue">Get in Touch</h2>
                    <p className="text-lg text-s-text-gray mt-2">Have a question or want to get started? Contact us!</p>
                </div>
                <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <input type="text" placeholder="Your Name" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-s-light-blue focus:outline-none" />
                            <input type="email" placeholder="Your Email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-s-light-blue focus:outline-none" />
                        </div>
                        <input type="text" placeholder="Subject" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-s-light-blue focus:outline-none" />
                        <textarea rows={5} placeholder="Your Message" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-s-light-blue focus:outline-none"></textarea>
                        <div className="text-center">
                            <button type="submit" className="bg-s-dark-blue text-white font-bold py-3 px-8 rounded-lg hover:bg-s-blue transition-colors duration-300">
                                Send Message
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
};

export default LandingPage;