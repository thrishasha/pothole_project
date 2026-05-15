import { useApp } from '../context/AppContext';
import StatsCard from '../components/dashboard/StatsCard';
import SeverityChart from '../components/dashboard/SeverityChart';
import RecentDetections from '../components/dashboard/RecentDetections';
import PotholeMap from '../components/dashboard/PotholeMap';
import { AlertTriangle, Activity, Building2, CheckCircle } from 'lucide-react';

const Dashboard = () => {
    const { data, loading, useRealApi, apiStatus } = useApp();

    // 🔹 Loading Skeleton
    if (loading) {
        return (
            <div className="space-y-6">
                <div className="bg-gray-200 animate-pulse rounded-xl h-32"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="bg-gray-200 animate-pulse rounded-xl h-32"></div>
                    ))}
                </div>
            </div>
        );
    }

    // 🔹 Stats from backend
    const stats = [
        { title: 'Total Potholes', value: data.totalPotholes || 0, icon: AlertTriangle, color: 'text-red-600' },
        { title: 'High Severity', value: data.highSeverity || 0, icon: Activity, color: 'text-orange-600' },
        { title: 'Cities Covered', value: data.citiesCovered || 0, icon: Building2, color: 'text-blue-600' },
        { title: 'Resolution Rate', value: data.resolutionRate || '0%', icon: CheckCircle, color: 'text-green-600' },
    ];

    return (
        <div className="space-y-6">

            {/* STATUS */}
            <div className={`p-3 rounded ${apiStatus === 'connected' ? 'bg-green-100' : 'bg-red-100'}`}>
                {apiStatus === 'connected' ? '✅ API Connected' : '❌ API Error'}
            </div>

            {/* STATS */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <StatsCard key={index} {...stat} />
                ))}
            </div>

            {/* CHART */}
            <div className="card p-6">
                <h2 className="text-xl font-semibold mb-4">Severity</h2>
                <SeverityChart data={data.severityData || []} />
            </div>

            {/* MAP */}
            <div className="card p-6">
                <h2 className="text-xl font-semibold mb-4">Live Map</h2>
                <div className="h-80">
                    <PotholeMap locations={data.mapLocations || []} />
                </div>
            </div>

            {/* TABLE */}
            <div className="card p-6">
                <h2 className="text-xl font-semibold mb-4">Recent Detections</h2>
                <RecentDetections detections={data.recentDetections || []} />
            </div>

        </div>
    );
};

export default Dashboard;   // ✅ IMPORTANT FIX