import { useMemo, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { mockServices } from './data';
import { levenshtein } from './utils/levenshtein';
import L from 'leaflet';

// Fix for default marker icons in Leaflet with webpack/vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

function App() {
  // State management
  const [searchInput, setSearchInput] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [allServices] = useState(mockServices);

  // Get unique categories from services
  const categories = useMemo(() => {
    const uniqueCategories = ['All', ...new Set(allServices.map(service => service.category))];
    return uniqueCategories;
  }, [allServices]);

  // Optimized search with category filter, normalization, and Levenshtein distance
  const filteredAndSortedResults = useMemo(() => {
    // Step 1: Filter by category
    let filtered = selectedCategory === 'All' 
      ? allServices 
      : allServices.filter(service => service.category === selectedCategory);

    // Step 2: If no search input, return filtered results
    const normalizedInput = searchInput.trim().replace(/\s/g, '').toUpperCase();
    if (!normalizedInput) {
      return filtered;
    }

    // Step 3: Calculate Levenshtein distance for each service with hybrid scoring
    const scored = filtered.map(service => {
      // Helper function to calculate smart fuzzy distance for service names
      const calculateNameDistance = (name, input) => {
        const normalizedName = (name || '').replace(/\s/g, '').toUpperCase();
        
        // Substring Priority: If name includes input, it's a perfect match (distance 0)
        if (normalizedName.includes(input)) {
          return 0;
        }
        
        // Word Tokenization: Split name into words and find best match
        // Split by spaces and common separators, then filter out empty strings
        const words = name.split(/[\s\-_]+/).filter(word => word.length > 0);
        
        if (words.length === 0) {
          // Fallback to direct comparison if no words found
          return levenshtein(input, normalizedName);
        }
        
        // Calculate distance against each word and take the minimum
        const wordDistances = words.map(word => {
          const normalizedWord = word.replace(/\s/g, '').toUpperCase();
          return levenshtein(input, normalizedWord);
        });
        
        return Math.min(...wordDistances);
      };
      
      // Calculate distance for name (smart fuzzy search)
      const normalizedName = (service.name || '').replace(/\s/g, '').toUpperCase();
      const distName = calculateNameDistance(service.name, normalizedInput);
      
      // Calculate distance for postcode (direct comparison)
      const normalizedPostcode = (service.postcode || '').replace(/\s/g, '').toUpperCase();
      const distPostcode = normalizedPostcode ? levenshtein(normalizedInput, normalizedPostcode) : Infinity;
      
      // Calculate distance for address (direct comparison)
      const normalizedAddress = (service.address || '').replace(/\s/g, '').toUpperCase();
      const distAddress = normalizedAddress ? levenshtein(normalizedInput, normalizedAddress) : Infinity;
      
      // Final score: best (lowest) score across all three fields
      const distance = Math.min(distName, distPostcode, distAddress);
      const exactMatch = distance === 0;
      
      return {
        ...service,
        distance,
        exactMatch
      };
    });

    // Step 4: Sort by exact match first, then by distance (ascending)
    scored.sort((a, b) => {
      if (a.exactMatch && !b.exactMatch) return -1;
      if (!a.exactMatch && b.exactMatch) return 1;
      return a.distance - b.distance;
    });

    // Step 5: Apply relevance threshold filter
    // Keep items only if they meet relevance criteria
    const relevanceThreshold = 3;
    const relevantResults = scored.filter(service => {
      // Edge case: If search input is empty, show all items (already handled earlier, but double-check)
      if (!normalizedInput) {
        return true;
      }

      // Keep if it's an exact match
      if (service.exactMatch) {
        return true;
      }

      // Keep if it contains the search string as a substring in any field
      const normalizedName = (service.name || '').replace(/\s/g, '').toUpperCase();
      const normalizedPostcode = (service.postcode || '').replace(/\s/g, '').toUpperCase();
      const normalizedAddress = (service.address || '').replace(/\s/g, '').toUpperCase();
      
      if (normalizedName.includes(normalizedInput) || 
          normalizedPostcode.includes(normalizedInput) || 
          normalizedAddress.includes(normalizedInput)) {
        return true;
      }

      // Keep if Levenshtein distance is low (<= 3) - allows for small typos
      if (service.distance <= relevanceThreshold) {
        return true;
      }

      // Otherwise, filter out (not relevant enough)
      return false;
    });

    return relevantResults;
  }, [allServices, selectedCategory, searchInput]);

  // Clear search and category
  const handleClear = () => {
    setSearchInput('');
    setSelectedCategory('All');
  };

  // NYC coordinates (40.7128, -74.0060)
  const nycCenter = [40.7128, -74.0060];

  return (
    <div className="h-screen flex flex-col lg:flex-row overflow-hidden bg-gray-100">
      {/* Left Sidebar - Full width on mobile, 35% on desktop */}
      <div className="w-full lg:w-[35%] flex flex-col bg-white shadow-lg overflow-hidden">
        {/* Sidebar Header */}
        <div className="bg-teal-700 text-white p-3 sm:p-4 md:p-6 shadow-md flex-shrink-0">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">Medical Service Locator</h1>
          <p className="text-teal-100 mt-1 md:mt-2 text-xs sm:text-sm md:text-base">
            Find nearby medical services in NYC
          </p>
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-6 space-y-3 sm:space-y-4">
          {/* Search Section */}
          <div className="bg-white rounded-lg shadow-md p-3 sm:p-4 md:p-6 space-y-3 sm:space-y-4 border border-gray-200">
            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800">
              Search Services
            </h2>
            
            {/* Category Filter Dropdown */}
            <div>
              <label 
                htmlFor="category" 
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Category
              </label>
              <select
                id="category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 sm:px-4 py-2.5 sm:py-2 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-white"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Search Input */}
            <div>
              <label 
                htmlFor="search" 
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Search by Name, Postcode, or Address
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  id="search"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="e.g., Dental, 10007, or Broadway"
                  className="flex-1 px-3 sm:px-4 py-2.5 sm:py-2 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  aria-label="Search by name, postcode, or address"
                />
                <button
                  type="button"
                  onClick={handleClear}
                  className="w-full sm:w-auto px-4 py-2.5 sm:py-2 text-sm sm:text-base bg-gray-100 text-gray-700 rounded-md border border-gray-200 hover:bg-gray-200 active:bg-gray-300 transition font-medium touch-manipulation"
                >
                  Clear
                </button>
              </div>
              <p className="mt-2 text-xs text-gray-500 leading-relaxed">
                Smart fuzzy search for names (substring & word matching). Direct matching for postcode/address.
              </p>
            </div>
          </div>

          {/* Results Section */}
          <div className="bg-white rounded-lg shadow-md p-3 sm:p-4 md:p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-3 sm:mb-4 flex-wrap gap-2">
              <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800">
                Results
              </h2>
              <span className="px-2 sm:px-3 py-1 bg-teal-100 text-teal-800 text-xs sm:text-sm font-medium rounded-full">
                {filteredAndSortedResults.length} {filteredAndSortedResults.length === 1 ? 'service' : 'services'}
              </span>
            </div>

            {/* Results List */}
            <div className="space-y-2 sm:space-y-3 max-h-[300px] sm:max-h-[400px] md:max-h-[500px] overflow-y-auto">
              {filteredAndSortedResults.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <p>No services found. Try adjusting your search or category filter.</p>
                </div>
              ) : (
                filteredAndSortedResults.map((service, idx) => (
                  <div
                    key={service.id}
                    className={`border rounded-lg p-2 sm:p-3 md:p-4 transition-shadow ${
                      idx === 0 && searchInput.trim()
                        ? 'bg-teal-50 border-teal-300 shadow-md'
                        : 'bg-gray-50 border-gray-200 hover:shadow-md'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2 gap-2">
                      <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-800">
                        {service.name}
                      </h3>
                      <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                        {idx === 0 && searchInput.trim() && (
                          <span className="text-xs font-semibold text-teal-700 bg-teal-100 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">
                            Best Match
                          </span>
                        )}
                        <span className="px-1.5 sm:px-2 md:px-3 py-0.5 sm:py-1 bg-teal-100 text-teal-800 text-xs font-medium rounded-full">
                          {service.type}
                        </span>
                      </div>
                    </div>
                    
                    <div className="space-y-1 text-xs sm:text-sm text-gray-600">
                      <p className="flex flex-col sm:flex-row sm:items-start">
                        <span className="font-medium text-gray-700 mr-2 mb-1 sm:mb-0">Address:</span>
                        <span>{service.address}</span>
                      </p>
                      {service.postcode && (
                        <p className="flex flex-col sm:flex-row sm:items-center">
                          <span className="font-medium text-gray-700 mr-2 mb-1 sm:mb-0">Postcode:</span>
                          <span className="text-gray-800 font-medium">{service.postcode}</span>
                        </p>
                      )}
                      <p className="flex flex-col sm:flex-row sm:items-center">
                        <span className="font-medium text-gray-700 mr-2 mb-1 sm:mb-0">Contact:</span>
                        <a 
                          href={`tel:${service.contact}`}
                          className="text-teal-600 hover:text-teal-800 hover:underline"
                        >
                          {service.contact}
                        </a>
                      </p>
                      {searchInput.trim() && (
                        <p className="flex flex-col sm:flex-row sm:items-center">
                          <span className="font-medium text-gray-700 mr-2 mb-1 sm:mb-0">Match:</span>
                          <span className="text-gray-800">
                            {service.exactMatch ? (
                              <span className="text-green-600 font-semibold">Exact match</span>
                            ) : (
                              `Distance: ${service.distance}`
                            )}
                          </span>
                        </p>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Map - Full width on mobile, 65% on desktop */}
      <div className="w-full lg:w-[65%] h-[50vh] lg:h-full relative flex-shrink-0">
        <MapContainer
          center={nycCenter}
          zoom={12}
          style={{ height: '100%', width: '100%' }}
          className="z-0"
          touchZoom={true}
          doubleClickZoom={true}
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {/* Render markers for filtered results */}
          {filteredAndSortedResults.map((service) => (
            <Marker
              key={service.id}
              position={[service.latitude, service.longitude]}
            >
              <Popup>
                <div className="p-2 min-w-[200px] sm:min-w-[250px]">
                  <h3 className="font-semibold text-gray-800 mb-1 text-sm sm:text-base">{service.name}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 mb-1">{service.type}</p>
                  <p className="text-xs text-gray-500 break-words">{service.address}</p>
                  {service.postcode && (
                    <p className="text-xs text-gray-500 mt-1">
                      <strong>Postcode:</strong> {service.postcode}
                    </p>
                  )}
                  <p className="text-xs sm:text-sm text-teal-600 mt-1">
                    <a href={`tel:${service.contact}`} className="hover:underline">{service.contact}</a>
                  </p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}

export default App;
