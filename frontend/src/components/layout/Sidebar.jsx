import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Map,
    List,
    BarChart3,
    Settings,
    AlertTriangle,
    Bell,
    HelpCircle
} from 'lucide-react';

const Sidebar = ({ isOpen }) => {
    const menuItems = [
        { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/map', icon: Map, label: 'Map View' },
        { path: '/detections', icon: List, label: 'Detections' },
        { path: '/analytics', icon: BarChart3, label: 'Analytics' },
        { path: '/settings', icon: Settings, label: 'Settings' },
    ];

    return (
        <div className={`fixed left-0 top-0 h-full bg-[#002245] text-white transition-all duration-300 z-50 ${isOpen ? 'w-64' : 'w-20'}`}>
            <div className="flex flex-col h-full">
                {/* Logo Section */}
                <div className="p-4 border-b border-white border-opacity-20">
                    <div className="flex items-center gap-3">
                        <div className="bg-[#4b7ba8] p-2 rounded-lg">
                            <AlertTriangle className="w-6 h-6 text-white" />
                        </div>
                        {isOpen && (
                            <div className="overflow-hidden">
                                <h1 className="font-bold text-lg whitespace-nowrap">RoadMonitor</h1>
                                <p className="text-xs opacity-80 whitespace-nowrap">AI Pothole Detection</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Navigation Menu */}
                <nav className="flex-1 py-6">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition-all duration-200 ${isActive
                                    ? 'bg-[#4b7ba8] text-white shadow-lg'
                                    : 'hover:bg-white hover:bg-opacity-10'
                                }`
                            }
                        >
                            <item.icon className="w-5 h-5 min-w-[20px]" />
                            {isOpen && <span className="whitespace-nowrap">{item.label}</span>}
                        </NavLink>
                    ))}
                </nav>

                {/* Bottom Section */}
                <div className="p-4 border-t border-white border-opacity-20">
                    <div className="space-y-2">
                        <NavLink
    to="/notifications"
    className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-2 w-full rounded-lg transition-all ${
            isActive
                ? 'bg-[#4b7ba8] text-white shadow-lg'
                : 'hover:bg-white hover:bg-opacity-10'
        }`
    }
>
    <Bell className="w-5 h-5" />
    {isOpen && <span className="text-sm">Notifications</span>}
</NavLink>
                        <button className="flex items-center gap-3 px-4 py-2 w-full rounded-lg hover:bg-white hover:bg-opacity-10 transition-all">
                            <HelpCircle className="w-5 h-5" />
                            {isOpen && <span className="text-sm">Help & Support</span>}
                        </button>
                    </div>
                    {isOpen && (
                        <div className="mt-4 pt-4 text-xs opacity-60 text-center">
                            <p>© 2026 RoadMonitor</p>
                            <p>AI-Powered System v1.0</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Sidebar;