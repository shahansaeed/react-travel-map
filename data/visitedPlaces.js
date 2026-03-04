// Travel data - add your visited places here
// coordinates: [latitude, longitude]
// For country codes, use ISO 3166-1 alpha-3 (e.g., "USA", "CAN", "JPN")

export const visitedPlaces = [
  {
    id: "home",
    city: "Toronto",
    country: "Canada",
    countryCode: "CAN",
    coordinates: [43.6532, -79.3832],
    visitDate: "Home",
    description: "Home base - where it all started",
    photos: [
      // {
      //   src: "/images/travel/toronto-1.jpg",
      //   alt: "CN Tower",
      //   caption: "Toronto skyline"
      // }
    ],
    highlight: true  // Red marker for home/current location
  },
  // Example: Add more places like this
  // {
  //   id: "tokyo-2024",
  //   city: "Tokyo",
  //   country: "Japan",
  //   countryCode: "JPN",
  //   coordinates: [35.6762, 139.6503],
  //   visitDate: "March 2024",
  //   description: "Cherry blossom season trip",
  //   photos: [
  //     {
  //       src: "/images/travel/tokyo-1.jpg",
  //       alt: "Shibuya Crossing",
  //       caption: "The famous scramble crossing"
  //     }
  //   ],
  //   highlight: false  // Amber marker for regular visits
  // },
]

// List of visited country codes (ISO 3166-1 alpha-3)
// https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3
export const visitedCountries = [
  "CAN", // Canada
  // Add more country codes as you visit them:
  // "USA", // United States
  // "GBR", // United Kingdom
  // "FRA", // France
  // "JPN", // Japan
  // "AUS", // Australia
]

export default visitedPlaces
