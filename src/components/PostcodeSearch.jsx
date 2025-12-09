import { useState } from 'react';

function PostcodeSearch({ onSearch }) {
  const [postcode, setPostcode] = useState('');
  const [error, setError] = useState('');

  // Basic validation before handing postcode to parent
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Basic validation: check for non-empty input
    if (!postcode.trim()) {
      setError('Please enter a postcode');
      return;
    }

    // Additional basic validation: UK postcodes typically have letters and numbers
    const postcodePattern = /^[A-Za-z0-9\s]+$/;
    if (!postcodePattern.test(postcode.trim())) {
      setError('Please enter a valid UK postcode format');
      return;
    }

    // Call the parent's handleSearch function
    onSearch(postcode.trim());
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 md:p-6 mb-4 md:mb-6">
      <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-3 md:mb-4">
        Find Nearby Services
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label 
            htmlFor="postcode" 
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Enter UK Postcode
          </label>
          {/* Stack on mobile, align inline on larger screens */}
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              id="postcode"
              value={postcode}
              onChange={(e) => setPostcode(e.target.value.toUpperCase())}
              placeholder="e.g., SW1A 1AA"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              aria-label="UK Postcode"
              aria-required="true"
            />
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              Search
            </button>
          </div>
          {error && (
            <p className="mt-2 text-sm text-red-600" role="alert">
              {error}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}

export default PostcodeSearch;

