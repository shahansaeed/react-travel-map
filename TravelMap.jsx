import { useState } from 'react'
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup
} from 'react-simple-maps'
import { visitedPlaces, visitedCountries } from './data/visitedPlaces'

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"

// Map ISO country codes to TopoJSON country names
// Add more mappings as needed for your visited countries
const countryCodeToName = {
  AFG: 'Afghanistan',
  ALB: 'Albania',
  DZA: 'Algeria',
  ARG: 'Argentina',
  AUS: 'Australia',
  AUT: 'Austria',
  BGD: 'Bangladesh',
  BEL: 'Belgium',
  BRA: 'Brazil',
  CAN: 'Canada',
  CHN: 'China',
  COL: 'Colombia',
  HRV: 'Croatia',
  CZE: 'Czechia',
  DNK: 'Denmark',
  EGY: 'Egypt',
  FIN: 'Finland',
  FRA: 'France',
  DEU: 'Germany',
  GRC: 'Greece',
  HKG: 'Hong Kong',
  HUN: 'Hungary',
  IND: 'India',
  IDN: 'Indonesia',
  IRL: 'Ireland',
  ISR: 'Israel',
  ITA: 'Italy',
  JPN: 'Japan',
  KEN: 'Kenya',
  MYS: 'Malaysia',
  MEX: 'Mexico',
  MAR: 'Morocco',
  NLD: 'Netherlands',
  NZL: 'New Zealand',
  NOR: 'Norway',
  PAK: 'Pakistan',
  PHL: 'Philippines',
  POL: 'Poland',
  PRT: 'Portugal',
  QAT: 'Qatar',
  RUS: 'Russia',
  SAU: 'Saudi Arabia',
  SGP: 'Singapore',
  ZAF: 'South Africa',
  KOR: 'South Korea',
  ESP: 'Spain',
  SWE: 'Sweden',
  CHE: 'Switzerland',
  TWN: 'Taiwan',
  THA: 'Thailand',
  TUR: 'Turkey',
  ARE: 'United Arab Emirates',
  GBR: 'United Kingdom',
  USA: 'United States of America',
  VNM: 'Vietnam',
}

// Create reverse mapping (name -> code)
const nameToCountryCode = Object.fromEntries(
  Object.entries(countryCodeToName).map(([code, name]) => [name, code])
)

// Get visited country names for highlighting
const visitedCountryNames = visitedCountries
  .map(code => countryCodeToName[code])
  .filter(Boolean)

export default function TravelMap({ onSelectCountry }) {
  const [tooltipContent, setTooltipContent] = useState('')
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 })
  const [position, setPosition] = useState({ coordinates: [0, 20], zoom: 1 })

  const handleZoomIn = () => {
    if (position.zoom >= 8) return
    setPosition(pos => ({ ...pos, zoom: pos.zoom * 1.5 }))
  }

  const handleZoomOut = () => {
    if (position.zoom <= 1) return
    setPosition(pos => ({ ...pos, zoom: pos.zoom / 1.5 }))
  }

  const handleReset = () => {
    setPosition({ coordinates: [0, 20], zoom: 1 })
  }

  const handleCountryClick = (countryName) => {
    const countryCode = nameToCountryCode[countryName]
    if (countryCode && visitedCountries.includes(countryCode)) {
      const cities = visitedPlaces.filter(place => place.countryCode === countryCode)
      if (cities.length > 0 && onSelectCountry) {
        onSelectCountry({ name: countryName, code: countryCode, cities })
      }
    }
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
                const isVisited = visitedCountryNames.includes(geo.properties.name)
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
                    onClick={() => handleCountryClick(geo.properties.name)}
                  />
                )
              })
            }
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-6 mt-4 text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-indigo-600 rounded"></div>
          <span>Visited Countries</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
          <span>Not Yet Visited</span>
        </div>
      </div>
    </div>
  )
}
