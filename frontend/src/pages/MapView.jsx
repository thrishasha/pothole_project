import { useApp } from '../context/AppContext';
import PotholeMap from '../components/dashboard/PotholeMap';
import { AlertCircle } from 'lucide-react';

const MapView = () => {
  const { data, loading } = useApp();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <h2 className="text-xl">Loading Map...</h2>
      </div>
    );
  }

  // ✅ FIX: Use correct backend-mapped data
  const locations = data.mapLocations || [];

  return (
    <div className="space-y-6 animate-slide-up">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Pothole Map - India</h1>
        <p className="text-gray-600 mt-1">
          Real-time geolocation of detected potholes
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* MAP */}
        <div className="lg:col-span-3 card p-4">
          <div className="h-[600px] rounded-lg overflow-hidden">

            {/* 🔥 PASS CORRECT DATA */}
            <PotholeMap locations={locations} />

          </div>
        </div>

        {/* SIDE PANEL */}
        <div className="space-y-4">

          {/* LEGEND */}
          <div className="card p-4">
            <h3 className="font-semibold text-lg mb-3">Legend</h3>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-600 rounded-full"></div>
                <span className="text-sm">High Severity</span>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                <span className="text-sm">Medium Severity</span>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-600 rounded-full"></div>
                <span className="text-sm">Low Severity</span>
              </div>
            </div>
          </div>

          {/* STATS */}
          <div className="card p-4">
            <h3 className="font-semibold text-lg mb-3">Quick Stats</h3>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Total Potholes</span>
                <span className="font-bold">{data.totalPotholes || 0}</span>
              </div>

              <div className="flex justify-between">
                <span>High Alerts</span>
                <span className="font-bold text-red-600">
                  {data.highSeverity || 0}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Locations</span>
                <span className="font-bold">{locations.length}</span>
              </div>
            </div>
          </div>

          {/* INFO */}
          <div className="card p-4 bg-blue-50">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-semibold text-sm">Live Tracking</h4>
                <p className="text-xs text-gray-600 mt-1">
                  Map updates automatically every 5 seconds
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default MapView;