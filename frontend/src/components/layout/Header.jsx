import { Menu, Bell, User, RefreshCw, Wifi, WifiOff, Database, Cloud, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useState, useEffect } from 'react';

const Header = ({ toggleSidebar }) => {
    const {
        realtime,
        setRealtime,
        refreshData,
        loading,
        lastUpdate,
        useRealApi,
        toggleApiMode
    } = useApp();

    const [showNotifications, setShowNotifications] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [currentTime, setCurrentTime] = useState(new Date());

    // Update current time
    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const notifications = [
        { id: 1, message: 'New pothole detected on Cape Road, Nagercoil', time: '2 min ago', severity: 'high', read: false },
        { id: 2, message: 'High severity pothole reported in Kanyakumari', time: '15 min ago', severity: 'high', read: false },
        { id: 3, message: 'Pothole resolved on Vadasery Main Road', time: '1 hour ago', severity: 'success', read: true },
        { id: 4, message: 'Daily report generated for Kanyakumari district', time: '3 hours ago', severity: 'info', read: true },
        { id: 5, message: 'New pothole detected on Marthandam Highway', time: '5 hours ago', severity: 'medium', read: true },
    ];

    

    const unreadCount = notifications.filter(n => !n.read).length;

    const formatTime = (date) => {
        return date.toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    };

    const formatDate = (date) => {
        return date.toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    return (
        <header className="bg-white shadow-md sticky top-0 z-40 border-b border-gray-100">
            <div className="flex items-center justify-between px-4 md:px-6 py-3 md:py-4">

                {/* Left Section - Menu & Location */}
                <div className="flex items-center gap-3 md:gap-4">
                    <button
                        onClick={toggleSidebar}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Toggle Sidebar"
                    >
                        <Menu className="w-5 h-5 text-gray-600" />
                    </button>

                    <div className="hidden md:block">
                        <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-[#4b7ba8]" />
                            <h2 className="text-lg font-semibold text-gray-800">Nagercoil, Tamil Nadu</h2>
                        </div>
                        <p className="text-xs text-gray-500">Kanyakumari District Monitoring System</p>
                    </div>
                </div>

                {/* Center Section - Time & Status */}
                <div className="hidden lg:block">
                    <div className="text-center">
                        <p className="text-sm font-medium text-gray-700">{formatDate(currentTime)}</p>
                        <p className="text-xs text-gray-500">{formatTime(currentTime)}</p>
                    </div>
                </div>

                {/* Right Section - Controls */}
                <div className="flex items-center gap-2 md:gap-3">

                    {/* API Mode Toggle */}
                    <button
                        onClick={toggleApiMode}
                        className={`flex items-center gap-1 md:gap-2 px-2 md:px-3 py-1.5 md:py-2 rounded-lg transition-all ${useRealApi
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'bg-gray-200 text-gray-600'
                            }`}
                        title={useRealApi ? 'Connected to Live API' : 'Using Demo Data'}
                    >
                        {useRealApi ? (
                            <Cloud className="w-4 h-4" />
                        ) : (
                            <Database className="w-4 h-4" />
                        )}
                        <span className="text-xs md:text-sm font-medium hidden sm:inline">
                            {useRealApi ? 'Live API' : 'Demo Mode'}
                        </span>
                        {useRealApi && (
                            <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                        )}
                    </button>

                    {/* Live Status Toggle */}
                    <button
                        onClick={() => setRealtime(!realtime)}
                        className={`flex items-center gap-1 md:gap-2 px-2 md:px-3 py-1.5 md:py-2 rounded-lg transition-all ${realtime
                                ? 'bg-green-600 text-white shadow-md'
                                : 'bg-gray-200 text-gray-600'
                            }`}
                        title={realtime ? 'Live Updates Active' : 'Live Updates Paused'}
                    >
                        {realtime ? <Wifi className="w-4 h-4" /> : <WifiOff className="w-4 h-4" />}
                        <span className="text-xs md:text-sm font-medium hidden sm:inline">
                            {realtime ? 'Live' : 'Paused'}
                        </span>
                        {realtime && <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>}
                    </button>

                    {/* Refresh Button */}
                    <button
                        onClick={refreshData}
                        className={`p-1.5 md:p-2 hover:bg-gray-100 rounded-lg transition-colors relative ${loading ? 'animate-spin' : ''
                            }`}
                        title="Refresh Data"
                        disabled={loading}
                    >
                        <RefreshCw className="w-4 h-4 md:w-5 md:h-5 text-gray-600" />
                    </button>

                    {/* Last Update Indicator */}
                    <div className="hidden lg:block text-xs text-gray-400">
                        {lastUpdate && (
                            <span>Updated: {lastUpdate.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>
                        )}
                    </div>

                    {/* Notifications */}
                    <div className="relative">
                        <button
                            onClick={() => setShowNotifications(!showNotifications)}
                            className="p-1.5 md:p-2 hover:bg-gray-100 rounded-lg relative transition-colors"
                            title="Notifications"
                        >
                            <Bell className="w-4 h-4 md:w-5 md:h-5 text-gray-600" />
                            {unreadCount > 0 && (
                                <span className="absolute top-0 right-0 w-2 h-2 md:w-2.5 md:h-2.5 bg-red-600 rounded-full animate-pulse"></span>
                            )}
                        </button>

                        {showNotifications && (
                            <>
                                <div
                                    className="fixed inset-0 z-40"
                                    onClick={() => setShowNotifications(false)}
                                ></div>
                                <div className="absolute right-0 mt-2 w-80 md:w-96 bg-white rounded-lg shadow-xl border overflow-hidden z-50 animate-slide-up">
                                    <div className="p-3 md:p-4 bg-gradient-to-r from-[#002245] to-[#4b7ba8] text-white">
                                        <div className="flex justify-between items-center">
                                            <h3 className="font-semibold text-sm md:text-base">Notifications</h3>
                                            <button className="text-xs opacity-80 hover:opacity-100">
                                                Mark all read
                                            </button>
                                        </div>
                                        <p className="text-xs opacity-80 mt-1">Nagercoil Region</p>
                                    </div>
                                    <div className="max-h-96 overflow-y-auto">
                                        {notifications.map(notif => (
                                            <div key={notif.id} className="p-3 md:p-4 border-b hover:bg-gray-50 cursor-pointer transition-colors">
                                                <div className="flex items-start gap-3">
                                                    <div className={`w-1.5 h-1.5 mt-2 rounded-full ${notif.severity === 'high' ? 'bg-red-600' :
                                                            notif.severity === 'success' ? 'bg-green-600' : 'bg-blue-600'
                                                        }`}></div>
                                                    <div className="flex-1">
                                                        <p className="text-xs md:text-sm text-gray-800">{notif.message}</p>
                                                        <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
                                                    </div>
                                                    {!notif.read && (
                                                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="p-2 md:p-3 bg-gray-50 text-center">
                                        <button className="text-xs md:text-sm text-[#4b7ba8] hover:text-[#002245]">
                                            View all notifications
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>

                    {/* User Menu */}
                    <div className="relative">
                        <button
                            onClick={() => setShowUserMenu(!showUserMenu)}
                            className="flex items-center gap-1 md:gap-2 p-1 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            <div className="w-7 h-7 md:w-8 md:h-8 bg-gradient-to-r from-[#002245] to-[#4b7ba8] rounded-full flex items-center justify-center text-white font-semibold text-sm">
                                TN
                            </div>
                            <div className="hidden lg:block text-left">
                                <p className="text-sm font-medium text-gray-700">Admin</p>
                                <p className="text-xs text-gray-500">Tamil Nadu</p>
                            </div>
                        </button>

                        {showUserMenu && (
                            <>
                                <div
                                    className="fixed inset-0 z-40"
                                    onClick={() => setShowUserMenu(false)}
                                ></div>
                                <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border overflow-hidden z-50">
                                    <div className="p-4 border-b bg-gray-50">
                                        <p className="font-semibold text-gray-800">System Administrator</p>
                                        <p className="text-xs text-gray-500">Nagercoil Region</p>
                                        <p className="text-xs text-[#4b7ba8] mt-1">admin@tnroads.gov.in</p>
                                    </div>
                                    <div className="py-2">
                                        <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors flex items-center gap-2">
                                            <User className="w-4 h-4" />
                                            Profile Settings
                                        </button>
                                        <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors flex items-center gap-2">
                                            <Database className="w-4 h-4" />
                                            {useRealApi ? 'Switch to Demo' : 'Switch to Live API'}
                                        </button>
                                        <hr className="my-2" />
                                        <button className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 transition-colors">
                                            Logout
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile Location Bar */}
            <div className="md:hidden px-4 pb-3">
                <div className="flex items-center gap-2">
                    <MapPin className="w-3 h-3 text-[#4b7ba8]" />
                    <p className="text-xs text-gray-600">Nagercoil, Kanyakumari District</p>
                </div>
            </div>
        </header>
    );
};

export default Header;