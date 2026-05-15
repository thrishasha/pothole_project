import { MapPin, Clock, AlertTriangle } from 'lucide-react';

const severityColors = {
  High: 'bg-red-100 text-red-700 border-red-200',
  Medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  Low: 'bg-green-100 text-green-700 border-green-200'
};

const RecentDetections = ({ detections }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Location</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Severity</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Confidence</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Time</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {detections.map((detection) => (
            <tr key={detection.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-800">{detection.area || detection.location}</span>
                </div>
               </td>
              <td className="px-4 py-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${severityColors[detection.severity]}`}>
                  {detection.severity}
                </span>
               </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{(detection.confidence * 100).toFixed(0)}%</span>
                  <div className="flex-1 max-w-24 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-[#4b7ba8] rounded-full h-2" 
                      style={{ width: `${detection.confidence * 100}%` }}
                    />
                  </div>
                </div>
               </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">
                    {typeof detection.timestamp === 'string' 
                      ? detection.time 
                      : new Date(detection.timestamp).toLocaleTimeString()}
                  </span>
                </div>
               </td>
              <td className="px-4 py-3">
                <span className="px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-700">
                  {detection.status || 'Reported'}
                </span>
               </td>
             </tr>
          ))}
        </tbody>
       </table>
    </div>
  );
};

export default RecentDetections;