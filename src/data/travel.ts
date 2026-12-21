export type TravelRegion = 'all' | 'na' | 'emea' | 'asia';

export interface TravelCity {
  name: string;
  country: string;
  region: Exclude<TravelRegion, 'all'>;
  lat: number;
  lon: number;
}

export const TRAVEL_CITIES: TravelCity[] = [
  // India (10)
  { name: 'New Delhi', country: 'India', region: 'asia', lat: 28.6139, lon: 77.209 },
  { name: 'Agra', country: 'India', region: 'asia', lat: 27.1767, lon: 78.0081 },
  { name: 'Bangalore', country: 'India', region: 'asia', lat: 12.9716, lon: 77.5946 },
  { name: 'Mumbai', country: 'India', region: 'asia', lat: 19.076, lon: 72.8777 },
  { name: 'Prayagraj (Allahabad)', country: 'India', region: 'asia', lat: 25.4358, lon: 81.8463 },
  { name: 'Lucknow', country: 'India', region: 'asia', lat: 26.8467, lon: 80.9462 },
  { name: 'Jammu', country: 'India', region: 'asia', lat: 32.7266, lon: 74.857 },
  { name: 'Mysore', country: 'India', region: 'asia', lat: 12.2958, lon: 76.6394 },
  { name: 'Chennai', country: 'India', region: 'asia', lat: 13.0827, lon: 80.2707 },
  { name: 'Hyderabad', country: 'India', region: 'asia', lat: 17.385, lon: 78.4867 },
  // East Asia (1)
  { name: 'Tokyo', country: 'Japan', region: 'asia', lat: 35.6762, lon: 139.6503 },
  // Middle East (2)
  { name: 'Dubai', country: 'UAE', region: 'emea', lat: 25.2048, lon: 55.2708 },
  { name: 'Doha', country: 'Qatar', region: 'emea', lat: 25.2854, lon: 51.531 },
  // Europe (3)
  { name: 'London', country: 'UK', region: 'emea', lat: 51.5074, lon: -0.1278 },
  { name: 'Paris', country: 'France', region: 'emea', lat: 48.8566, lon: 2.3522 },
  { name: 'Amsterdam', country: 'Netherlands', region: 'emea', lat: 52.3676, lon: 4.9041 },
  // Canada (5)
  { name: 'Ottawa', country: 'Canada', region: 'na', lat: 45.4215, lon: -75.6972 },
  { name: 'Montreal', country: 'Canada', region: 'na', lat: 45.5017, lon: -73.5673 },
  { name: 'Quebec City', country: 'Canada', region: 'na', lat: 46.8139, lon: -71.208 },
  { name: 'Toronto', country: 'Canada', region: 'na', lat: 43.6532, lon: -79.3832 },
  { name: 'Trois-Rivières', country: 'Canada', region: 'na', lat: 46.343, lon: -72.5419 },
  // United States (22)
  { name: 'New York City', country: 'USA', region: 'na', lat: 40.7128, lon: -74.006 },
  { name: 'Raleigh', country: 'USA', region: 'na', lat: 35.7796, lon: -78.6382 },
  { name: 'Washington, DC', country: 'USA', region: 'na', lat: 38.9072, lon: -77.0369 },
  { name: 'Baltimore', country: 'USA', region: 'na', lat: 39.2904, lon: -76.6122 },
  { name: 'Ocean City, MD', country: 'USA', region: 'na', lat: 38.3365, lon: -75.0849 },
  { name: 'Harpers Ferry', country: 'USA', region: 'na', lat: 39.3254, lon: -77.7389 },
  { name: 'Philadelphia', country: 'USA', region: 'na', lat: 39.9526, lon: -75.1652 },
  { name: 'Pittsburgh', country: 'USA', region: 'na', lat: 40.4406, lon: -79.9959 },
  { name: 'Niagara Falls', country: 'USA', region: 'na', lat: 43.0962, lon: -79.0377 },
  { name: 'Boston', country: 'USA', region: 'na', lat: 42.3601, lon: -71.0589 },
  { name: 'Miami', country: 'USA', region: 'na', lat: 25.7617, lon: -80.1918 },
  { name: 'Key West', country: 'USA', region: 'na', lat: 24.5551, lon: -81.78 },
  { name: 'Atlanta', country: 'USA', region: 'na', lat: 33.749, lon: -84.388 },
  { name: 'Athens, GA', country: 'USA', region: 'na', lat: 33.9519, lon: -83.3576 },
  { name: 'Savannah, GA', country: 'USA', region: 'na', lat: 32.0809, lon: -81.0912 },
  { name: 'Virginia Beach', country: 'USA', region: 'na', lat: 36.8529, lon: -75.978 },
  { name: 'Austin', country: 'USA', region: 'na', lat: 30.2672, lon: -97.7431 },
  { name: 'Chicago', country: 'USA', region: 'na', lat: 41.8781, lon: -87.6298 },
  { name: 'Syracuse', country: 'USA', region: 'na', lat: 43.0481, lon: -76.1474 },
  { name: 'Toledo', country: 'USA', region: 'na', lat: 41.6528, lon: -83.5379 },
  { name: 'Myrtle Beach', country: 'USA', region: 'na', lat: 33.6891, lon: -78.8867 },
  { name: 'Burlington, VT', country: 'USA', region: 'na', lat: 44.4759, lon: -73.2121 },
];

export const TRAVEL_HIGHLIGHTS = [
  { city: 'Atlanta, GA', subtitle: 'Tech Tower', src: 'photos/atlanta-tech-tower.jpg' },
  { city: 'Ocean City, MD', subtitle: 'Beach sunset', src: 'photos/ocean-city.jpg' },
  { city: 'Toronto, ON', subtitle: 'CN Tower skyline', src: 'photos/toronto.jpg' },
  { city: 'Athens, GA', subtitle: 'Night out', src: 'photos/athens.jpg' },
  { city: 'Washington, DC', subtitle: 'Georgetown sunset', src: 'photos/sunset-bridge.jpg' },
  { city: 'Harpers Ferry', subtitle: 'Bridge hike', src: 'photos/travel-bridge.jpg' },
];
