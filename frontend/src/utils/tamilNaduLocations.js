// Tamil Nadu - Nagercoil & Kanyakumari District Locations
export const tamilNaduLocations = {
  nagercoil: { lat: 8.1700, lng: 77.4300, name: 'Nagercoil', district: 'Kanyakumari' },
  kanyakumari: { lat: 8.0883, lng: 77.5385, name: 'Kanyakumari', district: 'Kanyakumari' },
  marthandam: { lat: 8.3070, lng: 77.2260, name: 'Marthandam', district: 'Kanyakumari' },
  kuzhithurai: { lat: 8.3180, lng: 77.1830, name: 'Kuzhithurai', district: 'Kanyakumari' },
  colachel: { lat: 8.1740, lng: 77.2560, name: 'Colachel', district: 'Kanyakumari' },
  padmanabhapuram: { lat: 8.2420, lng: 77.3260, name: 'Padmanabhapuram', district: 'Kanyakumari' },
  thiruvananthapuram: { lat: 8.5241, lng: 76.9366, name: 'Thiruvananthapuram', district: 'Kerala' },
  tirunelveli: { lat: 8.7139, lng: 77.7567, name: 'Tirunelveli', district: 'Tirunelveli' },
  madurai: { lat: 9.9252, lng: 78.1198, name: 'Madurai', district: 'Madurai' },
  chennai: { lat: 13.0827, lng: 80.2707, name: 'Chennai', district: 'Chennai' }
};

export const nagercoilRoads = [
  'Cape Road', 'Kanyakumari Highway', 'Vadasery Main Road', 
  'Parvathipuram Road', 'Konam Road', 'Asaripallam Road',
  'Kottar Road', 'Nagercoil Bypass', 'Marthandam Highway',
  'Kuzhithurai Main Road', 'Colachel Beach Road', 'Padmanabhapuram Palace Road'
];

export const getNearbyLocations = (centerLat, centerLng, radiusKm = 5) => {
  // Generate random locations near Nagercoil
  const locations = [];
  for (let i = 0; i < 20; i++) {
    const latOffset = (Math.random() - 0.5) * (radiusKm / 111);
    const lngOffset = (Math.random() - 0.5) * (radiusKm / (111 * Math.cos(centerLat * Math.PI / 180)));
    locations.push({
      lat: centerLat + latOffset,
      lng: centerLng + lngOffset
    });
  }
  return locations;
};