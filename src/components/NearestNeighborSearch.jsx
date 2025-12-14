import { useMemo, useState } from 'react';
import { levenshtein } from '../utils/levenshtein';

// Demo data; replace with your real code list
const sampleCodes = ["AB12 3C", "AB12 99", "ZZ00 11", "AB12 3D", "XY90 4D"];

/**
 * Nearest-neighbor search for alphanumeric codes using Levenshtein distance.
 * Highlights the best match and orders the rest by similarity.
 */
function NearestNeighborSearch({ codes = sampleCodes }) {
  const [query, setQuery] = useState('');

  // Memoized "smart sort" to avoid recalculating on every render
  const sorted = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return codes;

    // Build distance list with priority flags
    const scored = codes.map(code => {
      const distance = levenshtein(trimmed.toUpperCase(), code.toUpperCase());
      const exactMatch = distance === 0;
      return { code, distance, exactMatch };
    });

    // Exact matches first, then by ascending distance
    scored.sort((a, b) => {
      if (a.exactMatch && !b.exactMatch) return -1;
      if (!a.exactMatch && b.exactMatch) return 1;
      return a.distance - b.distance;
    });

    return scored;
  }, [codes, query]);

  return (
    <div className="bg-white rounded-lg shadow-md p-4 md:p-6 space-y-4">
      <div>
        <h2 className="text-xl md:text-2xl font-semibold text-gray-800">Nearest Neighbor Search</h2>
        <p className="text-sm text-gray-600 mt-1">Orders codes by similarity to your input.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type a code, e.g., AB12 3C"
          className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button
          type="button"
          onClick={() => setQuery('')}
          className="w-full sm:w-auto px-4 py-2 bg-gray-100 text-gray-700 rounded-md border border-gray-200 hover:bg-gray-200 transition"
        >
          Clear
        </button>
      </div>

      <div className="space-y-2">
        {sorted.map((item, idx) => (
          <div
            key={item.code}
            className={`flex items-center justify-between border rounded-md px-3 py-2 ${idx === 0 ? 'bg-blue-50 border-blue-200' : 'bg-white border-gray-200'}`}
          >
            <div className="flex flex-col">
              <span className="font-semibold text-gray-800">{item.code}</span>
              <span className="text-xs text-gray-500">
                {item.exactMatch ? 'Exact match' : `Distance: ${item.distance}`}
              </span>
            </div>
            {idx === 0 && (
              <span className="text-xs font-semibold text-blue-700 bg-blue-100 px-2 py-1 rounded-full">
                Best match
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default NearestNeighborSearch;
