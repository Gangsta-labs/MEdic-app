import { useState } from 'react';
import PostcodeSearch from './components/PostcodeSearch';
import ServiceResults from './components/ServiceResults';
import { mockServices } from './data';
import { calculateDistance } from './utils/distance';

function App() {
  // State management
  const [inputPostcode, setInputPostcode] = useState('');
  const [allServices] = useState(mockServices);
  const [postcodeCoordinates, setPostcodeCoordinates] = useState(null);
  const [results, setResults] = useState([]);

  /**
   * Handle search function
   * 
   * This function is triggered when a postcode is submitted.
   * It performs the following steps:
   * 1. Mock geo-lookup: Uses fixed coordinates (51.5074, 0.1278) for any postcode
   * 2. Calculation: Iterates through all services and calculates distance using Haversine formula
   * 3. Sorting: Sorts services by distance (ascending, closest first)
   * 4. State Update: Updates results state to trigger display
   * 
   * @param {string} postcode - The user-entered UK postcode
   */
  const handleSearch = (postcode) => {
    // Store the input postcode
    setInputPostcode(postcode);

    // Mock Geo-Lookup: Skip external Postcode API call
    // For testing, assume any postcode converts to fixed London coordinates
    const fixedLat = 51.5074;
    const fixedLon = 0.1278;
    
    setPostcodeCoordinates({ lat: fixedLat, lon: fixedLon });

    // Calculate distance for each service
    const servicesWithDistance = allServices.map(service => {
      const distance = calculateDistance(
        fixedLat,
        fixedLon,
        service.latitude,
        service.longitude
      );
      
      return {
        ...service,
        distance: distance
      };
    });

    // Sort by distance (ascending, closest first)
    const sortedServices = servicesWithDistance.sort((a, b) => {
      return a.distance - b.distance;
    });

    // Update results state to trigger display
    setResults(sortedServices);
  };

  // Layout: header + growable main + sticky footer
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <header className="bg-blue-700 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4 md:py-6">
          <h1 className="text-2xl md:text-3xl font-bold">NHS Service Locator</h1>
          <p className="text-blue-100 mt-1 md:mt-2 text-sm md:text-base">Find nearby patient services by postcode</p>
        </div>
      </header>

      {/* Main Content */}
      {/* Main results area grows to push footer down */}
      <main className="container mx-auto px-4 py-4 md:py-8 max-w-4xl flex-grow">
        <PostcodeSearch onSearch={handleSearch} />
        
        {results.length > 0 && (
          <ServiceResults services={results} />
        )}

        {results.length === 0 && inputPostcode && (
          <div className="bg-white rounded-lg shadow-md p-4 md:p-6 text-center text-gray-600">
            <p>No services found. Please try a different postcode.</p>
          </div>
        )}

        {!inputPostcode && (
          <div className="bg-white rounded-lg shadow-md p-4 md:p-6 text-center text-gray-600">
            <p>Enter a postcode above to search for nearby services.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 mt-auto">
        <div className="container mx-auto px-4 py-4 md:py-6 text-center text-xs md:text-sm">
          <p>NHS Service Locator - For healthcare professionals</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

