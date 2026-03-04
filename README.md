# React Travel Map 🗺️

An interactive world travel map component for React. Showcase the places you've visited with country highlighting, city markers, and photo galleries.

![React Travel Map Demo](https://shahansaeed.com/images/travel-map-demo.png)

## ✨ Features

- 🗺️ Interactive world map with zoom & pan
- 🎨 Country highlighting for visited places
- 📍 Custom city markers
- 📸 Photo gallery modal
- 🌙 Dark mode support
- 📱 Mobile responsive
- 🔑 No API keys required
- 🎨 Tailwind CSS styling

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install react-simple-maps
```

### 2. Copy the Components

Download these files into your project:

- `TravelMap.jsx` → `src/components/`
- `TravelPhotoModal.jsx` → `src/components/`
- `visitedPlaces.js` → `src/data/`

### 3. Add Your Visited Places

Edit `src/data/visitedPlaces.js`:

```javascript
export const visitedPlaces = [
  {
    id: "tokyo-2024",
    city: "Tokyo",
    country: "Japan",
    countryCode: "JPN",  // ISO 3166-1 alpha-3
    coordinates: [35.6762, 139.6503],  // [lat, lng]
    visitDate: "March 2024",
    description: "Cherry blossom season",
    photos: [
      { 
        src: "/images/travel/tokyo.jpg", 
        alt: "Tokyo Tower", 
        caption: "View from Shibuya" 
      }
    ],
    highlight: false  // Set true for special trips
  },
  // Add more places...
]

// Array of country codes for highlighting
export const visitedCountries = ["JPN", "USA", "CAN"]
```

**Finding Coordinates:** Use [latlong.net](https://www.latlong.net/) to get coordinates for any city.

**Country Codes:** Must be [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format (3-letter codes like "USA", "CAN", "JPN").

### 4. Use the Components

```jsx
import { useState } from 'react'
import TravelMap from './components/TravelMap'
import TravelPhotoModal from './components/TravelPhotoModal'

export default function Travel() {
  const [selectedPlace, setSelectedPlace] = useState(null)

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-8">
        Places I've Explored
      </h1>
      
      <TravelMap onSelectPlace={setSelectedPlace} />
      
      {selectedPlace && (
        <TravelPhotoModal
          place={selectedPlace}
          onClose={() => setSelectedPlace(null)}
        />
      )}
    </div>
  )
}
```

## 📁 File Structure

```
src/
├── components/
│   ├── TravelMap.jsx        # Main map component
│   └── TravelPhotoModal.jsx # Photo gallery modal
└── data/
    └── visitedPlaces.js     # Your travel data
```

## 🎨 Customization

### Map Colors

Edit the colors in `TravelMap.jsx`:

```jsx
// Visited country color
fill={isVisited ? "#6366f1" : "#e2e8f0"}

// City marker color
fill="#ef4444"
```

### Marker Size

Adjust the marker radius:

```jsx
<circle r={4 / zoom} ... />
```

### Home Location

Add an `isHome` property to mark your home base with a special icon:

```javascript
{
  id: "home",
  city: "Edmonton",
  country: "Canada",
  isHome: true,
  // ...
}
```

## 🔧 Requirements

- React 18+
- Tailwind CSS 3+
- react-simple-maps

## 📝 License

MIT License - Free for personal and commercial use.

## 🙏 Credits

- [react-simple-maps](https://www.react-simple-maps.io/) - SVG map rendering
- [Natural Earth](https://www.naturalearthdata.com/) - Map data

## 🔗 Live Demo

See it in action: [shahansaeed.com/travel](https://shahansaeed.com/#/travel)

---

Made with ❤️ by [Shahan Saeed](https://shahansaeed.com)
