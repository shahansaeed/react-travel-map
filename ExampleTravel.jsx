// Example Travel Page - Copy this to your pages folder
import { useState } from 'react'
import TravelMap from './TravelMap'
import { visitedPlaces, visitedCountries } from './data/visitedPlaces'

// Modal for showing cities in selected country
function CityModal({ country, onClose }) {
  if (!country) return null
  
  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" 
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-6"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            {country.name}
          </h3>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <i className="fa-solid fa-xmark text-gray-500 dark:text-gray-400"></i>
          </button>
        </div>
        
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          <i className="fa-solid fa-location-dot mr-2"></i>
          {country.cities.length} {country.cities.length === 1 ? 'city' : 'cities'} visited
        </p>
        
        <ul className="space-y-2">
          {country.cities.map((city, index) => (
            <li 
              key={index}
              className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
            >
              <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center">
                <i className="fa-solid fa-city text-indigo-600 dark:text-indigo-400 text-sm"></i>
              </div>
              <span className="text-gray-900 dark:text-white font-medium">
                {city.city}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function Travel() {
  const [selectedCountry, setSelectedCountry] = useState(null)

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Places I have Explored
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Highlighted countries are places I have visited. Click a country to see the cities.
        </p>
      </div>

      {/* Stats */}
      <div className="flex justify-center gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl px-8 py-4 text-center shadow-sm">
          <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
            {visitedCountries.length}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Countries</div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl px-8 py-4 text-center shadow-sm">
          <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
            {visitedPlaces.length}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Cities</div>
        </div>
      </div>

      {/* Map */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 mb-8">
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 text-center">
          <i className="fa-solid fa-hand-pointer mr-2"></i>
          Click a highlighted country to see cities visited
        </p>
        <TravelMap onSelectCountry={setSelectedCountry} />
      </div>

      {/* City Modal */}
      <CityModal 
        country={selectedCountry} 
        onClose={() => setSelectedCountry(null)} 
      />
    </div>
  )
}
