# Weather Now — COMP3123 Lab Test 2

A React weather app that lets you search any city and see its current weather
plus a 5-day forecast.

**Student:** Mackenzie Hodgson — 101597352
**Course:** COMP3123 Full Stack Development I, George Brown College
**Lab Test 2 — due December 3, 2026**

## Features

- Search for any city (defaults to Toronto on load)
- Current weather: temperature, feels-like, condition description, large weather icon
- °C / °F toggle
- Details grid: humidity, pressure, wind speed + compass direction, cloud cover,
  precipitation, sunrise, sunset, today's precipitation chance
- Local time and timezone for the searched city
- 5-day forecast with daily icons, high/low temperatures, and precipitation probability
- Recent searches (up to 5, clickable, saved in localStorage)
- Loading, error (city not found / network failure), and empty states
- Background colour changes with the weather (clear, cloudy, rain, snow, thunder, fog, day/night)
- Responsive, mobile-friendly layout

## API Used

This project uses **Open-Meteo** as the free alternative API allowed by the
lab test handout (no API key required, no signup):

- Geocoding API — resolves a city name to coordinates:
  `https://geocoding-api.open-meteo.com/v1/search?name={city}&count=5&language=en&format=json`
- Forecast API — current conditions and 5-day forecast:
  `https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max&temperature_unit=celsius&wind_speed_unit=kmh&timezone=auto&forecast_days=5`

Weather condition icons are served from OpenWeatherMap's public icon URLs
(`https://openweathermap.org/img/wn/{icon}@2x.png`); WMO weather codes returned
by Open-Meteo are mapped to human-readable descriptions and matching icon codes
in `src/utils/weather.js`. No API key is needed for the icons either.

## Tech Stack

- React 19 + Vite
- Axios — HTTP requests to the Open-Meteo APIs
- RxJS — debounced search input (a `Subject` with `debounceTime(500ms)`, so a
  search only fires after the user pauses typing)
- React Hooks — `useState` and `useEffect` for state and data fetching
- Components with props: `SearchBar`, `WeatherCard`, `DetailsGrid`, `Forecast`

## Setup

Prerequisites: Node.js 18+ and npm.

```bash
# Install dependencies
npm install

# Run the development server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

No environment variables or API keys are required.

## Project Structure

```
101597352_comp3123_labtest2/
├── index.html
├── package.json
├── vite.config.js
├── public/
└── src/
    ├── main.jsx
    ├── App.jsx                 # App shell, city state, data fetching (useEffect)
    ├── App.css                 # Theme gradients + responsive layout
    ├── index.css
    ├── components/
    │   ├── SearchBar.jsx       # Debounced search input (RxJS Subject)
    │   ├── WeatherCard.jsx     # City, local time, icon, temp, feels-like, °C/°F toggle
    │   ├── DetailsGrid.jsx     # Humidity, pressure, wind, cloud, precip, sun times
    │   └── Forecast.jsx        # 5-day forecast
    ├── services/
    │   └── weatherService.js   # Axios calls to Open-Meteo geocoding + forecast
    └── utils/
        └── weather.js          # WMO code mapping, icons, compass, temp/time formatting
```

## Screenshots

<!-- Screenshots to be added -->

- Home page — Toronto weather on load
- Search result — another city
- 5-day forecast view
- Mobile view

## Notes / Assumptions

- The handout allows a free public weather API as an alternative to
  OpenWeatherMap; Open-Meteo was chosen because it needs no API key and no
  signup, so the app works out of the box with no configuration.
- City search uses the first (best) match returned by the Open-Meteo Geocoding
  API. If a name matches multiple places, the top result is used.
- Temperatures are fetched in Celsius from the API; the °F toggle converts
  client-side.
- Sunrise/sunset and local time use the city's own timezone returned by the
  API (`timezone=auto`).
- Recent searches are stored in the browser's localStorage only.
```

## License

Course project — COMP3123 Lab Test 2.
