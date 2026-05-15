import { Routes, Route } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import MapView from './pages/MapView';
import Detections from './pages/Detections';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import ErrorModal from './components/common/ErrorModal';
import ApiStatusBar from './components/common/ApiStatusBar';
import Notifications from "./pages/Notifications";
import { useState } from 'react';

function AppContent() {
  const { loading, refreshData, apiError, apiStatus, useRealApi } = useApp();
  const [showErrorModal, setShowErrorModal] = useState(false);

  if (loading && !localStorage.getItem('initialLoadDone')) {
    localStorage.setItem('initialLoadDone', 'true');
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-gray-200 rounded-full"></div>
          <div className="w-16 h-16 border-4 border-[#002245] rounded-full border-t-transparent animate-spin absolute top-0"></div>
        </div>
        <p className="mt-4 text-gray-600">Loading RoadMonitor...</p>
        <p className="text-sm text-gray-400 mt-2">
          {useRealApi ? 'Connecting to API...' : 'Using Demo Data'}
        </p>
      </div>
    );
  }

  return (
    <>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/map" element={<MapView />} />
          <Route path="/detections" element={<Detections />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/notifications" element={<Notifications />} />
        </Routes>
      </Layout>

      {/* Error Modal */}
      {showErrorModal && apiError && (
        <ErrorModal
          error={apiError}
          onClose={() => setShowErrorModal(false)}
          onRetry={() => {
            setShowErrorModal(false);
            refreshData();
          }}
          useRealApi={useRealApi}
        />
      )}

      {/* Status Bar */}
      <ApiStatusBar
        apiStatus={apiStatus}
        apiError={apiError}
        useRealApi={useRealApi}
        onViewError={() => setShowErrorModal(true)}
      />
    </>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;