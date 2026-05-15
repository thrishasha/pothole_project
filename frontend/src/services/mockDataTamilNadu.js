// Tamil Nadu - Nagercoil & Kanyakumari District Specific Mock Data

// Generate potholes specific to Nagercoil region
const generateNagercoilPotholes = () => {
  const potholes = [];
  const locations = [
    { lat: 8.1700, lng: 77.4300, area: 'Nagercoil - Cape Road', severity: 'High' },
    { lat: 8.1715, lng: 77.4315, area: 'Nagercoil - Vadasery', severity: 'Medium' },
    { lat: 8.1690, lng: 77.4285, area: 'Nagercoil - Konam', severity: 'Low' },
    { lat: 8.0883, lng: 77.5385, area: 'Kanyakumari - Beach Road', severity: 'High' },
    { lat: 8.3070, lng: 77.2260, area: 'Marthandam - Main Road', severity: 'Medium' },
    { lat: 8.3180, lng: 77.1830, area: 'Kuzhithurai - Highway', severity: 'High' },
    { lat: 8.1740, lng: 77.2560, area: 'Colachel - Coastal Road', severity: 'Low' },
    { lat: 8.2420, lng: 77.3260, area: 'Padmanabhapuram - Palace Road', severity: 'Medium' },
    { lat: 8.1650, lng: 77.4350, area: 'Parvathipuram - Main', severity: 'High' },
    { lat: 8.1730, lng: 77.4280, area: 'Asaripallam - Bypass', severity: 'Medium' },
    { lat: 8.3100, lng: 77.2200, area: 'Marthandam - Bypass', severity: 'Low' },
    { lat: 8.1760, lng: 77.4320, area: 'Nagercoil - Railway Station', severity: 'High' },
    { lat: 8.1680, lng: 77.4290, area: 'Nagercoil - Bus Stand', severity: 'Medium' },
    { lat: 8.0900, lng: 77.5400, area: 'Kanyakumari - Sunrise Point', severity: 'Low' },
    { lat: 8.2450, lng: 77.3300, area: 'Padmanabhapuram - Fort Area', severity: 'Medium' },
  ];

  for (let i = 0; i < 50; i++) {
    const loc = locations[Math.floor(Math.random() * locations.length)];
    const severity = Math.random() > 0.7 ? 'High' : Math.random() > 0.4 ? 'Medium' : 'Low';
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 30));
    
    potholes.push({
      id: i + 1,
      ...loc,
      severity,
      confidence: severity === 'High' ? 0.85 + Math.random() * 0.14 : 
                   severity === 'Medium' ? 0.65 + Math.random() * 0.19 : 
                   0.5 + Math.random() * 0.14,
      timestamp: date,
      status: Math.random() > 0.6 ? 'Pending' : Math.random() > 0.5 ? 'In Progress' : 'Resolved',
      potholeSize: severity === 'High' ? 'Large (>50cm)' : severity === 'Medium' ? 'Medium (30-50cm)' : 'Small (<30cm)',
      reportedBy: 'AI Detection System',
      images: [`/pothole_${i+1}.jpg`]
    });
  }
  return potholes;
};

export const mockTamilNaduData = {
  // Dashboard Stats
  totalPotholes: 847,
  highSeverity: 234,
  mediumSeverity: 389,
  lowSeverity: 224,
  locationsTracked: 15,
  citiesCovered: 8,
  district: 'Kanyakumari',
  focusArea: 'Nagercoil Region',
  
  // Time-based stats
  thisMonthDetections: 156,
  lastMonthDetections: 128,
  avgResponseTime: '36 hours',
  resolutionRate: '72%',
  
  // Severity Data for charts
  severityData: [
    { severity: 'Low', count: 224, color: '#10b981' },
    { severity: 'Medium', count: 389, color: '#f59e0b' },
    { severity: 'High', count: 234, color: '#dc2626' },
  ],
  
  // Recent Detections (last 15)
  recentDetections: generateNagercoilPotholes().slice(0, 15),
  
  // All Potholes
  allPotholes: generateNagercoilPotholes(),
  
  // Recent locations for map
  recentLocations: [
    { lat: 8.1700, lng: 77.4300, severity: 'high', area: 'Nagercoil Center' },
    { lat: 8.1715, lng: 77.4315, severity: 'medium', area: 'Vadasery' },
    { lat: 8.1690, lng: 77.4285, severity: 'low', area: 'Konam' },
    { lat: 8.0883, lng: 77.5385, severity: 'high', area: 'Kanyakumari' },
    { lat: 8.3070, lng: 77.2260, severity: 'medium', area: 'Marthandam' },
    { lat: 8.3180, lng: 77.1830, severity: 'high', area: 'Kuzhithurai' },
    { lat: 8.1740, lng: 77.2560, severity: 'low', area: 'Colachel' },
    { lat: 8.2420, lng: 77.3260, severity: 'medium', area: 'Padmanabhapuram' },
  ],
  
  // Zone-wise Data for Nagercoil region
  cityWiseData: [
    { city: 'Nagercoil Town', potholes: 245, resolved: 178 },
    { city: 'Kanyakumari', potholes: 187, resolved: 134 },
    { city: 'Marthandam', potholes: 168, resolved: 112 },
    { city: 'Kuzhithurai', potholes: 124, resolved: 89 },
    { city: 'Colachel', potholes: 78, resolved: 56 },
    { city: 'Padmanabhapuram', potholes: 45, resolved: 32 },
  ],
  
  // Map locations for dashboard
  mapLocations: [
    { lat: 8.1700, lng: 77.4300, severity: 'high', area: 'Nagercoil Center' },
    { lat: 8.1715, lng: 77.4315, severity: 'medium', area: 'Vadasery' },
    { lat: 8.1690, lng: 77.4285, severity: 'low', area: 'Konam' },
    { lat: 8.0883, lng: 77.5385, severity: 'high', area: 'Kanyakumari' },
    { lat: 8.3070, lng: 77.2260, severity: 'medium', area: 'Marthandam' },
    { lat: 8.3180, lng: 77.1830, severity: 'high', area: 'Kuzhithurai' },
    { lat: 8.1740, lng: 77.2560, severity: 'low', area: 'Colachel' },
    { lat: 8.2420, lng: 77.3260, severity: 'medium', area: 'Padmanabhapuram' },
  ],
  
  // Recent alerts specific to Nagercoil
  recentAlerts: [
    { id: 1, message: 'High severity pothole detected on Cape Road, Nagercoil', time: '5 min ago', severity: 'critical' },
    { id: 2, message: 'Multiple potholes reported on Kanyakumari Highway', time: '15 min ago', severity: 'high' },
    { id: 3, message: 'Road damage near Nagercoil Railway Station', time: '1 hour ago', severity: 'medium' },
    { id: 4, message: 'Pothole resolved on Konam Road', time: '2 hours ago', severity: 'success' },
  ]
};

export default mockTamilNaduData;