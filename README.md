## NYC Service Locator

React single-page application for exploring healthcare and medical services across New York City with a smart, typo-tolerant search and an interactive map.

### Description

The **NYC Service Locator** lets users quickly find nearby medical and community services in New York City.  
It combines a fuzzy text search (using a custom Levenshtein-based nearest-neighbor algorithm) with category filters and a **Leaflet** map, so the list of services, the map markers, and the result counter always stay in sync.

### Tech Stack

- **React (Vite)**: Modern, component-based UI and fast dev tooling.
- **Tailwind CSS**: Utility-first styling for a responsive, accessible layout.
- **Leaflet + React-Leaflet**: Interactive map with pan/zoom controls and popups.
- **Custom Levenshtein Utility**: `levenshtein(a, b)` function for typo-tolerant matching and relevance scoring.
- **Geospatial Utility**: `calculateDistance(lat1, lon1, lat2, lon2)` Haversine helper for distance calculations between coordinates.

### Features

- **Smart Search (Nearest Neighbor + Levenshtein)**

  - Uses a custom **Levenshtein distance** implementation to compute how similar the user’s query is to service names, addresses, and postcodes.
  - Allows for common typos and minor spelling mistakes by treating small distances (for example, distance ≤ 2) as acceptable matches.
  - Highlights the **best match** and exposes the underlying distance score when searching.

- **Multi-field Filtering (Names, Postcodes, Addresses)**

  - Single search box that checks against:
    - **Service name** (e.g. “Dental Clinic”),
    - **Postcode** (e.g. “10007”),
    - **Street address** (e.g. “Broadway”).
  - Input is normalized (trimmed, whitespace removed, uppercased) so that formatting differences do not prevent matches.

- **Interactive Map (Leaflet)**

  - NYC-centered map (approx. latitude 40.7128, longitude -74.0060).
  - **Markers** for all currently matching services only.
  - **Popups** show core information (name, type, address, postcode, contact).
  - Fully interactive: supports pan, zoom, scroll wheel, touch zoom, and double-click zoom.

- **Category Filtering**

  - Dropdown for **service categories** (for example: GP, Dentist, Optician, School/Nursery).
  - “All” category shows everything; choosing a category restricts both the **list** and the **map** to that category.

- **Always-in-Sync Results, Map, and Counter**
  - The **results list**, **map markers**, and **results count chip** are all driven from the **same computed array** of filtered and sorted services.
  - Changing the search text or category immediately recomputes this array, so there is no risk of one view becoming outdated.

### Documentation – How It Works

#### Search Logic (Relevance and Hiding Irrelevant Results)

1. **Normalize Input**

   - The raw text from the search input is:
     - Trimmed,
     - All internal whitespace removed,
     - Converted to **uppercase**.
   - If, after normalization, the input is empty, the app returns **only the category-filtered list** (no additional text filter is applied).

2. **Apply Category Filter First**

   - All services start from a base dataset (for example, `mockServices`).
   - If the user selects a category:
     - **“All”**: every service remains eligible.
     - Any other category: services are filtered to those whose `category` matches the selected value.

3. **Compute Per-service Scores**

   - For each service still in the category-filtered set:
     - Name, address, and postcode are also normalized (remove spaces, uppercase).
     - Three **Levenshtein distances** are computed:
       - Distance between query and normalized **name**.
       - Distance between query and normalized **address**.
       - Distance between query and normalized **postcode**.
   - Logical match flags are then derived:
     - **Name match**: name contains the normalized input **or** the Levenshtein distance to the name is ≤ 2.
     - **Address match**: address contains the normalized input **or** the Levenshtein distance to the address is ≤ 2.
     - **Postcode match**: postcode starts with or exactly equals the normalized input.
   - A combined **distance score** is computed as the minimum of the three distances, and a separate `exactMatch` flag is set when any of the fields is an exact normalized match.

4. **Hide Irrelevant Results**

   - After scoring, services are **filtered out** unless at least one of the following holds:
     - `isNameMatch`,
     - `isAddressMatch`,
     - `isPostcodeMatch`.
   - This ensures that only services that are genuinely related to the user’s query (by substring or by small Levenshtein distance) are shown.

5. **Sort by Relevance**
   - The remaining services are **sorted in ascending order of distance**.
   - Exact matches naturally sit at the top (distance = 0).
   - The first item in the list is treated as the **best match** and visually highlighted.

#### Sync Mechanism (Results List, Map, and Counter)

1. **Single Source of Truth**

   - The app uses a memoized value (for example, `filteredAndSortedResults`) computed from:
     - The full service dataset,
     - The selected category,
     - The current search input.
   - This function is the **only place** where search and filtering logic is applied.

2. **Results List**

   - The scrollable **results list** is rendered by mapping over `filteredAndSortedResults`.
   - Each result card shows name, type, address, postcode (if available), contact, and the match info (exact match vs. distance).

3. **Map Markers**

   - The **Leaflet map** renders a `<Marker>` for every service in `filteredAndSortedResults`.
   - When the array changes (due to a new search query or different category), the markers update **automatically** because they are driven by the same data.

4. **Result Counter**

   - The pill-shaped **counter** (e.g. “12 services”) simply shows `filteredAndSortedResults.length`.
   - Whenever the filtered list changes, the count updates in real time, using the **exact same set** as the list and map.

5. **Why This Stays Consistent**
   - By centralizing all filtering and sorting into a single memoized computation and feeding that directly into:
     - The list,
     - The map,
     - The counter,
   - The UI avoids duplication and keeps every view synchronized with the same underlying data.

### Setup

#### Prerequisites

- **Node.js** and **npm** installed on your machine.

#### Installation and Local Development

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

   - If you prefer using `npm start`, you can add the following script to `package.json`:
     - `"start": "vite"`
   - Then run:

   ```bash
   npm start
   ```

3. **Open the app**
   - By default, Vite will start on a URL similar to `http://localhost:5173/`.
   - Open it in your browser to use the **NYC Service Locator**.
