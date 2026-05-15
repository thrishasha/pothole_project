const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px]">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-gray-200 rounded-full"></div>
        <div className="w-16 h-16 border-4 border-[#002245] rounded-full border-t-transparent animate-spin absolute top-0"></div>
      </div>
      <p className="mt-4 text-gray-600 font-medium">Loading road data...</p>
      <p className="text-sm text-gray-400 mt-1">Fetching latest pothole detections</p>
    </div>
  );
};

export default LoadingSpinner;