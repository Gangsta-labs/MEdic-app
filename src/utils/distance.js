/**
 * Calculate the distance between two geographic coordinates using the Haversine formula.
 * 
 * The Haversine formula determines the great-circle distance between two points on a sphere
 * given their longitudes and latitudes. This is particularly useful for calculating distances
 * on Earth, which can be approximated as a sphere.
 * 
 * Formula:
 * a = sin²(Δφ/2) + cos(φ1) * cos(φ2) * sin²(Δλ/2)
 * c = 2 * atan2(√a, √(1−a))
 * d = R * c
 * 
 * Where:
 * - φ is latitude, λ is longitude
 * - R is Earth's radius (≈ 3,959 miles)
 * - Δφ and Δλ are the differences in latitude and longitude
 * 
 * @param {number} lat1 - Latitude of the first point (in degrees)
 * @param {number} lon1 - Longitude of the first point (in degrees)
 * @param {number} lat2 - Latitude of the second point (in degrees)
 * @param {number} lon2 - Longitude of the second point (in degrees)
 * @returns {number} The distance between the two points in miles
 */
export function calculateDistance(lat1, lon1, lat2, lon2) {
  // Earth's radius in miles
  const R = 3959;
  
  // Convert degrees to radians
  const toRadians = (degrees) => degrees * (Math.PI / 180);
  
  const φ1 = toRadians(lat1);
  const φ2 = toRadians(lat2);
  const Δφ = toRadians(lat2 - lat1);
  const Δλ = toRadians(lon2 - lon1);
  
  // Haversine formula
  const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
            Math.cos(φ1) * Math.cos(φ2) *
            Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  
  // Distance in miles
  const distance = R * c;
  
  return distance;
}

