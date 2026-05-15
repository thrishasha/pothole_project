import { XCircle, AlertCircle, WifiOff, RefreshCw, Database } from 'lucide-react';

const ErrorModal = ({ error, onClose, onRetry, useRealApi }) => {
    if (!error) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 animate-fade-in">
            <div className="bg-white rounded-xl max-w-2xl w-full max-h-[80vh] overflow-hidden shadow-2xl animate-slide-up">
                {/* Header */}
                <div className="bg-gradient-to-r from-red-600 to-red-700 p-4 text-white">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <XCircle className="w-6 h-6" />
                            <h2 className="text-xl font-semibold">API Connection Error</h2>
                        </div>
                        <button onClick={onClose} className="hover:opacity-80">
                            ✕
                        </button>
                    </div>
                </div>

                {/* Body */}
                <div className="p-6 overflow-y-auto max-h-[60vh]">
                    <div className="mb-4 p-4 bg-red-50 rounded-lg border border-red-200">
                        <div className="flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
                            <div>
                                <p className="font-semibold text-red-800">Error Message:</p>
                                <p className="text-red-700 mt-1">{error.message || 'Failed to connect to backend API'}</p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="p-4 bg-gray-50 rounded-lg">
                            <h3 className="font-semibold mb-2 flex items-center gap-2">
                                <WifiOff className="w-4 h-4" />
                                Connection Details
                            </h3>
                            <div className="space-y-1 text-sm">
                                <p><span className="font-medium">Status:</span> {error.status || 'Failed'}</p>
                                <p><span className="font-medium">Status Text:</span> {error.statusText || 'Connection Refused'}</p>
                                <p><span className="font-medium">Timestamp:</span> {new Date(error.timestamp).toLocaleString()}</p>
                                <p><span className="font-medium">Data Source:</span> {useRealApi ? 'Live API (Failed)' : 'Demo Mode'}</p>
                            </div>
                        </div>

                        {error.details && (
                            <div className="p-4 bg-yellow-50 rounded-lg">
                                <h3 className="font-semibold mb-2">Technical Details</h3>
                                <pre className="text-xs overflow-x-auto p-2 bg-white rounded">
                                    {typeof error.details === 'string' ? error.details : JSON.stringify(error.details, null, 2)}
                                </pre>
                            </div>
                        )}

                        <div className="p-4 bg-blue-50 rounded-lg">
                            <h3 className="font-semibold mb-2">📚 Troubleshooting Steps:</h3>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-600">1.</span>
                                    <span>Make sure backend server is running on <code className="bg-white px-1 rounded">http://localhost:5000</code></span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-600">2.</span>
                                    <span>Check if MySQL database is connected and tables are created</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-600">3.</span>
                                    <span>Verify API endpoints are responding: <code className="bg-white px-1 rounded">curl http://localhost:5000/api/dashboard/stats</code></span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-600">4.</span>
                                    <span>Check CORS configuration in backend (allow origin: http://localhost:5173)</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-600">5.</span>
                                    <span>Switch to <strong>Demo Mode</strong> to test without backend</span>
                                </li>
                            </ul>
                        </div>

                        <div className="p-4 bg-green-50 rounded-lg">
                            <h3 className="font-semibold mb-2">💡 Learning Points:</h3>
                            <ul className="space-y-1 text-sm">
                                <li>• Frontend is making API calls to <code className="bg-white px-1 rounded">http://localhost:5000/api</code></li>
                                <li>• If backend is not running, it falls back to mock data</li>
                                <li>• Toggle between <strong>Demo Mode</strong> and <strong>Live API</strong> using the button in header</li>
                                <li>• Check browser console (F12) for detailed error logs</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 border-t bg-gray-50 flex gap-3">
                    <button
                        onClick={onRetry}
                        className="flex-1 bg-[#002245] text-white py-2 rounded-lg hover:bg-[#4b7ba8] transition flex items-center justify-center gap-2"
                    >
                        <RefreshCw className="w-4 h-4" />
                        Retry Connection
                    </button>
                    <button
                        onClick={onClose}
                        className="flex-1 border border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition"
                    >
                        Dismiss
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ErrorModal;