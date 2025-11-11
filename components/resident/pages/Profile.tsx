import React from 'react';

const Profile: React.FC = () => {
    const inputStyles = "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-s-light-blue focus:outline-none bg-gray-50";
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-s-dark-blue">Profile Management</h1>
                <p className="text-s-text-gray">Update your contact information and password.</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                            <input type="text" className={inputStyles} defaultValue="Rohan Sharma" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">House Number</label>
                            <input type="text" className={inputStyles} defaultValue="A-405" readOnly />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                            <input type="email" className={inputStyles} defaultValue="rohan.sharma@email.com" />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                            <input type="tel" className={inputStyles} defaultValue="99123-XXXXX" />
                        </div>
                    </div>
                    
                    <div className="border-t pt-6">
                         <h3 className="text-lg font-bold text-s-dark-blue mb-4">Change Password</h3>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                                <input type="password" placeholder="Enter new password" className={inputStyles} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                                <input type="password" placeholder="Confirm new password" className={inputStyles} />
                            </div>
                        </div>
                    </div>

                    <div className="text-right">
                         <button type="submit" className="bg-s-dark-blue text-white font-bold py-2 px-6 rounded-lg hover:bg-s-blue transition-colors">
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Profile;
