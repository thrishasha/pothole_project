import { Wifi, WifiOff, Database, Cloud, AlertCircle } from 'lucide-react';

const ApiStatusBar = ({ apiStatus, apiError, useRealApi, onViewError }) => {
  const getStatusColor = () => {
    if (!useRealApi) return 'bg-gray-500';
    if (apiStatus === 'connected') return 'bg-green-500';
    if (apiStatus === 'connecting') return 'bg-yellow-500 animate-pulse';
    return 'bg-red-500';
  };

  const getStatusText = () => {
    if (!useRealApi) return 'Demo Mode (Mock Data)';
    if (apiStatus === 'connected') return 'API Connected ✓';
    if (apiStatus === 'connecting') return 'Connecting to API...';
    return 'API Error ✗';
  };

  const getStatusIcon = () => {
    if (!useRealApi) return Database;
    if (apiStatus === 'connected') return Cloud;
    if (apiStatus === 'connecting') return Wifi;
    return WifiOff;
  };

  const StatusIcon = getStatusIcon();

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="bg-white rounded-lg shadow-lg border overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-2">
          <div className={`w-2 h-2 rounded-full ${getStatusColor()}`} />
          <StatusIcon className={`w-4 h-4 ${!useRealApi ? 'text-gray-500' : apiStatus === 'connected' ? 'text-green-500' : 'text-red-500'}`} />
          <span className="text-sm font-medium">{getStatusText()}</span>
          {apiError && (
            <button
              onClick={onViewError}
              className="ml-2 text-red-600 hover:text-red-700"
            >
              <AlertCircle className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApiStatusBar;