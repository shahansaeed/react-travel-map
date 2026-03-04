# React Travel Map

An interactive world travel map component for React. Showcase the countries you have visited with country highlighting and click-to-reveal cities.

## Features

- Interactive world map with zoom and pan
- Country highlighting for visited places
- Click-to-reveal city list per country
- Country name tooltips on hover
- Dark mode support
- Mobile responsive
- No API keys required
- Tailwind CSS styling

## Quick Start

### 1. Install Dependencies

```bash
npm install react-simple-maps
```

### 2. Copy the Components

Download these files into your project:

- `TravelMap.jsx` -> `src/components/`
- `ExampleTravel.jsx` -> `src/pages/Travel.jsx` (or inline the CityModal)
- `data/visitedPlaces.js` -> `src/data/`

### 3. Add Your Visited Places

Edit `src/data/visitedPlaces.js`:

```javascript
// countryCode uses ISO 3166-1 alpha-3 (e.g., "USA", "CAN", "JPN")

export const visitedPlaces = [
  { city: "Toronto", countryCode: "CAN" },
  { city: "Tokyo", countryCode: "JPN" },
  { city: "New York", countryCode: "USA" },
  // Add more cities...
]

// Array of country codes for highlighting
export const visitedCountries = ["CAN", "JPN", "USA"]
```

**Country Codes:** Must be [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format (3-letter codes).

### 4. Use the Components

```jsx
import { useState } from 'react'
import TravelMap from './components/TravelMap'
import { visitedPlaces, visitedCountries } from './data/visitedPlaces'

// CityModal component - shows cities when country is clicked
function CityModal({ country, onClose }) {
  if (!country) return null
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 
                    bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6"
           onClick={e => e.stopPropagation()}>
        <h3 className="text-xl font-bold mb-4">{country.name}</h3>
        <ul className="space-y-2">
          {country.cities.map((city, i) => (
            <li key={i} className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              {city.city}
            </li>
          ))}
        </ul>
        <button onClick={onClose} className="mt-4 px-4 py-2 bg-gray-200 rounded">
          Close
        </button>
      </div>
    </div>
  )
}

export default function Travel() {
  const [selectedCountry, setSelectedCountry] = useState(null)

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-8">
        Places I have Explored
      </h1>
      
      <TravelMap onSelectCountry={setSelectedCountry} />
      
      <CityModal 
        country={selectedCountry} 
        onClose={() => setSelectedCountry(null)} 
      />
    </div>
  )
}
```

## File Structure

```
src/
  components/
    TravelMap.jsx      # Main map component
  data/
    visitedPlaces.js   # Your travel data
  pages/
    Travel.jsx         # Example page with CityModal
```

## Country Code Mapping

The TravelMap component includes a mapping from ISO country codes to TopoJSON names. If you visit a country not in the mapping, add it to the `countryCodeToName` object in `TravelMap.jsx`:

```javascript
const countryCodeToName = {
  CAN: 'Canada',
  USA: 'United States of America',
  JPN: 'Japan',
  // Add more as needed...
}
```

## Live Demo

See it in action at [shahansaeed.com/travel](https://shahansaeed.com/#/travel)

## License

MIT - Free for personal and commercial use.
