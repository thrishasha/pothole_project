import { indianRoadNames } from '../utils/indiaLocations';

const generateIndianPotholes = () => {
    const potholes = [];
    const locations = [
        { lat: 12.9716, lng: 77.5946, area: 'Bangalore - MG Road' },
        { lat: 12.9720, lng: 77.5950, area: 'Bangalore - Church Street' },
        { lat: 12.9705, lng: 77.5935, area: 'Bangalore - Brigade Road' },
        { lat: 19.0760, lng: 72.8777, area: 'Mumbai - Marine Drive' },
        { lat: 19.0780, lng: 72.8800, area: 'Mumbai - Bandra West' },
        { lat: 28.6139, lng: 77.2090, area: 'Delhi - Connaught Place' },
        { lat: 28.6150, lng: 77.2100, area: 'Delhi - Chandni Chowk' },
        { lat: 17.3850, lng: 78.4867, area: 'Hyderabad - Banjara Hills' },
        { lat: 22.5726, lng: 88.3639, area: 'Kolkata - Park Street' },
        { lat: 18.5204, lng: 73.8567, area: 'Pune - FC Road' }
    ];

    for (let i = 0; i < 50; i++) {
        const loc = locations[Math.floor(Math.random() * locations.length)];
        const severity = Math.random() > 0.7 ? 'High' : Math.random() > 0.4 ? 'Medium' : 'Low';
        potholes.push({
            id: i + 1,
            ...loc,
            severity,
            confidence: severity === 'High' ? 0.85 + Math.random() * 0.14 :
                severity === 'Medium' ? 0.65 + Math.random() * 0.19 :
                    0.5 + Math.random() * 0.14,
            timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
            status: Math.random() > 0.7 ? 'Pending' : 'Reported',
            potholeSize: severity === 'High' ? 'Large (>50cm)' : severity === 'Medium' ? 'Medium (30-50cm)' : 'Small (<30cm)'
        });
    }
    return potholes;
};

export const mockDashboardData = {
    totalPotholes: 1247,
    highSeverity: 342,
    mediumSeverity: 567,
    lowSeverity: 338,
    locationsTracked: 25,
    citiesCovered: 12,
    avgResponseTime: '48 hours',
    thisMonthDetections: 342,
    severityData: [
        { severity: 'Low', count: 338, color: '#10b981' },
        { severity: 'Medium', count: 567, color: '#f59e0b' },
        { severity: 'High', count: 342, color: '#dc2626' },
    ],
    recentDetections: generateIndianPotholes().slice(0, 10),
    allPotholes: generateIndianPotholes(),
    cityWiseData: [
        { city: 'Mumbai', potholes: 245, resolved: 89 },
        { city: 'Delhi', potholes: 312, resolved: 112 },
        { city: 'Bangalore', potholes: 198, resolved: 67 },
        { city: 'Chennai', potholes: 167, resolved: 54 },
        { city: 'Kolkata', potholes: 145, resolved: 48 },
        { city: 'Hyderabad', potholes: 123, resolved: 41 },
    ]
};