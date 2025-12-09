import { useState } from 'react';

function ServiceResults({ services }) {
  const [selectedType, setSelectedType] = useState('All');

  // Service types for filtering
  const serviceTypes = ['All', 'GP', 'School/Nursery', 'Dentist', 'Optician'];

  // Filter services based on selected type
  // Filter services by type while keeping "All" option
  const filteredServices = selectedType === 'All' 
    ? services 
    : services.filter(service => service.type === selectedType);

  return (
    <div className="bg-white rounded-lg shadow-md p-4 md:p-6">
      <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-3 md:mb-4">
        Service Results
      </h2>
      
      {/* Filter Tabs / Segmented Controls */}
      <div className="mb-4 md:mb-6">
        <div className="flex flex-wrap gap-1 md:gap-2 border-b border-gray-200 overflow-x-auto">
          {serviceTypes.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-3 md:px-4 py-2 font-medium text-xs md:text-sm transition-colors whitespace-nowrap ${
                selectedType === type
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-4 text-sm text-gray-600">
        {filteredServices.length === 0 ? (
          <p>No services found for the selected type.</p>
        ) : (
          <p>
            Showing {filteredServices.length} {filteredServices.length === 1 ? 'service' : 'services'}
            {selectedType !== 'All' && ` (${selectedType})`}
          </p>
        )}
      </div>

      {/* Scrolling Container for Service List */}
      <div className="max-h-[400px] md:max-h-[600px] overflow-y-auto space-y-3">
        {filteredServices.map((service) => (
          <div
            key={service.id}
            className="border border-gray-200 rounded-lg p-3 md:p-4 hover:shadow-md transition-shadow bg-gray-50"
          >
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2 gap-2">
              <h3 className="text-base md:text-lg font-semibold text-gray-800">
                {service.name}
              </h3>
              <span className="px-2 md:px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full self-start">
                {service.type}
              </span>
            </div>
            
            <div className="space-y-1 text-sm text-gray-600">
              <p className="flex flex-col sm:flex-row sm:items-start">
                <span className="font-medium text-gray-700 mr-2 mb-1 sm:mb-0">Address:</span>
                <span>{service.address}</span>
              </p>
              <p className="flex flex-col sm:flex-row sm:items-center">
                <span className="font-medium text-gray-700 mr-2 mb-1 sm:mb-0">Contact:</span>
                <a 
                  href={`tel:${service.contact}`}
                  className="text-blue-600 hover:text-blue-800 hover:underline"
                >
                  {service.contact}
                </a>
              </p>
              <p className="flex flex-col sm:flex-row sm:items-center">
                <span className="font-medium text-gray-700 mr-2 mb-1 sm:mb-0">Distance:</span>
                <span className="text-gray-800 font-medium">
                  {service.distance ? `${service.distance.toFixed(1)} miles` : 'N/A'}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ServiceResults;

