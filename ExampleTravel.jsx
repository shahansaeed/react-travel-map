// Example Travel Page - Copy this to your pages folder
import { useState } from 'react'
import TravelMap from './TravelMap'
import TravelPhotoModal from './TravelPhotoModal'
import { visitedPlaces, visitedCountries } from './data/visitedPlaces'

export default function Travel() {
  const [selectedPlace, setSelectedPlace] = useState(null)

  // Calculate stats
  const stats = {
    countries: visitedCountries.length,
    cities: visitedPlaces.length,
    photos: visitedPlaces.reduce((acc, place) => acc + (place.photos?.length || 0), 0)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Places I've Explored
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Click on any marker to see photos and stories from that location. 
          Highlighted countries are places I've visited.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-sm">
          <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
            {stats.countries}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Countries</div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-sm">
          <div className="text-3xl font-bold text-amber-500">
            {stats.cities}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Cities</div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-sm">
          <div className="text-3xl font-bold text-green-500">
            {stats.photos}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Photos</div>
        </div>
      </div>

      {/* Map */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 mb-8">
        <TravelMap onSelectPlace={setSelectedPlace} />
      </div>

      {/* Photo Modal */}
      {selectedPlace && (
        <TravelPhotoModal
          place={selectedPlace}
          onClose={() => setSelectedPlace(null)}
        />
      )}
    </div>
  )
}
