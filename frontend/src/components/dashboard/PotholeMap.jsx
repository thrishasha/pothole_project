import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from 'react-leaflet';
import L from 'leaflet';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const getMarkerColor = (severity) => {
    switch (severity?.toLowerCase()) {
        case 'high': return '#dc2626';
        case 'medium': return '#f59e0b';
        default: return '#10b981';
    }
};

const getRadius = (severity) => {
    switch (severity?.toLowerCase()) {
        case 'high': return 12;
        case 'medium': return 8;
        default: return 5;
    }
};

const PotholeMap = ({ locations }) => {
    const center = [20.5937, 78.9629]; // India center

    return (
        <MapContainer
            center={center}
            zoom={5}
            style={{ height: '100%', width: '100%' }}
            className="rounded-lg"
        >
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            {locations.map((loc, idx) => (
                <CircleMarker
                    key={idx}
                    center={[loc.lat, loc.lng]}
                    radius={getRadius(loc.severity)}
                    fillColor={getMarkerColor(loc.severity)}
                    color="#ffffff"
                    weight={2}
                    opacity={1}
                    fillOpacity={0.8}
                >
                    <Popup>
                        <div className="p-2 min-w-[200px]">
                            <p className="font-bold text-gray-800">📍 {loc.area || 'Pothole Location'}</p>
                            <hr className="my-2" />
                            <p className="text-sm">Severity: <span className={`font-bold ${loc.severity === 'High' ? 'text-red-600' :
                                    loc.severity === 'Medium' ? 'text-orange-600' : 'text-green-600'
                                }`}>{loc.severity}</span></p>
                            <p className="text-sm">Confidence: {(loc.confidence * 100).toFixed(0)}%</p>
                            <p className="text-sm">Size: {loc.potholeSize || 'Medium'}</p>
                            <p className="text-xs text-gray-500 mt-2">Reported: {new Date(loc.timestamp).toLocaleDateString('en-IN')}</p>
                            <button className="mt-2 w-full bg-[#002245] text-white text-sm py-1 rounded hover:bg-[#4b7ba8] transition">
                                Assign to Authority
                            </button>
                        </div>
                    </Popup>
                </CircleMarker>
            ))}
        </MapContainer>
    );
};

export default PotholeMap;