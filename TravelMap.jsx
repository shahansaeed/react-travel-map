import { useState } from 'react'
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  ZoomableGroup
} from 'react-simple-maps'
import { visitedPlaces, visitedCountries } from './data/visitedPlaces'

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"

export default function TravelMap({ onSelectPlace }) {
  const [tooltipContent, setTooltipContent] = useState('')
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 })
  const [position, setPosition] = useState({ coordinates: [0, 20], zoom: 1 })

  const handleZoomIn = () => {
    if (position.zoom >= 4) return
    setPosition(pos => ({ ...pos, zoom: pos.zoom * 1.5 }))
  }

  const handleZoomOut = () => {
    if (position.zoom <= 1) return
    setPosition(pos => ({ ...pos, zoom: pos.zoom / 1.5 }))
  }

  const handleReset = () => {
    setPosition({ coordinates: [0, 20], zoom: 1 })
  }

  return (
    <div className="relative w-full">
      {/* Zoom Controls */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
        <button
          onClick={handleZoomIn}
          className="w-10 h-10 bg-white dark:bg-gray-800 rounded-lg shadow-md flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          aria-label="Zoom in"
        >
          <i className="fa-solid fa-plus"></i>
        </button>
        <button
          onClick={handleZoomOut}
          className="w-10 h-10 bg-white dark:bg-gray-800 rounded-lg shadow-md flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          aria-label="Zoom out"
        >
          <i className="fa-solid fa-minus"></i>
        </button>
        <button
          onClick={handleReset}
          className="w-10 h-10 bg-white dark:bg-gray-800 rounded-lg shadow-md flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          aria-label="Reset view"
        >
          <i className="fa-solid fa-expand"></i>
        </button>
      </div>

      {/* Tooltip */}
      {tooltipContent && (
        <div
          className="absolute z-20 px-3 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm rounded-lg shadow-lg pointer-events-none transform -translate-x-1/2 -translate-y-full"
          style={{ left: tooltipPosition.x, top: tooltipPosition.y - 10 }}
        >
          {tooltipContent}
        </div>
      )}

      {/* Map */}
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          scale: 120,
          center: [0, 20]
        }}
        className="w-full h-auto"
        style={{ width: '100%', height: 'auto' }}
      >
        <ZoomableGroup
          zoom={position.zoom}
          center={position.coordinates}
          onMoveEnd={setPosition}
        >
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const isVisited = visitedCountries.includes(geo.properties.name) || 
                                  visitedCountries.includes(geo.id)
                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={isVisited ? "#4F46E5" : "#E5E7EB"}
                    stroke="#FFFFFF"
                    strokeWidth={0.5}
                    className="outline-none transition-colors duration-200"
                    style={{
                      default: {
                        fill: isVisited ? "#4F46E5" : "#E5E7EB",
                      },
                      hover: {
                        fill: isVisited ? "#6366F1" : "#D1D5DB",
                        cursor: 'pointer'
                      },
                      pressed: {
                        fill: isVisited ? "#4338CA" : "#9CA3AF",
                      }
                    }}
                    onMouseEnter={() => {
                      setTooltipContent(geo.properties.name)
                    }}
                    onMouseLeave={() => {
                      setTooltipContent('')
                    }}
                    onMouseMove={(evt) => {
                      const rect = evt.currentTarget.ownerSVGElement.getBoundingClientRect()
                      setTooltipPosition({
                        x: evt.clientX - rect.left,
                        y: evt.clientY - rect.top
                      })
                    }}
                  />
                )
              })
            }
          </Geographies>

          {/* City Markers */}
          {visitedPlaces.map((place) => (
            <Marker
              key={place.id}
              coordinates={[place.coordinates[1], place.coordinates[0]]}
              onClick={() => onSelectPlace && onSelectPlace(place)}
              onMouseEnter={() => setTooltipContent(`${place.city}, ${place.country}`)}
              onMouseLeave={() => setTooltipContent('')}
            >
              <g
                className="cursor-pointer"
                transform="translate(-12, -24)"
              >
                {/* Pin shape */}
                <path
                  d="M12 0C5.4 0 0 5.4 0 12c0 7.2 12 24 12 24s12-16.8 12-24c0-6.6-5.4-12-12-12z"
                  fill={place.highlight ? "#EF4444" : "#F59E0B"}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  className="transition-all duration-200 hover:scale-110 origin-bottom"
                />
                <circle
                  cx="12"
                  cy="10"
                  r="4"
                  fill="#FFFFFF"
                />
              </g>
            </Marker>
          ))}
        </ZoomableGroup>
      </ComposableMap>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-6 mt-4 text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-indigo-600 rounded"></div>
          <span>Visited Countries</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded-full"></div>
          <span>Home / Current</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-amber-500 rounded-full"></div>
          <span>Cities Visited</span>
        </div>
      </div>
    </div>
  )
}
