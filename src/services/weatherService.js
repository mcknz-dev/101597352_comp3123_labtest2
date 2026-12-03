import axios from 'axios';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

// Look up a city name and return matching places (name, country, lat, lon).
export async function searchCity(name) {
  const { data } = await axios.get(GEOCODING_URL, {
    params: { name, count: 5, language: 'en', format: 'json' },
  });
  return data.results || [];
}

// Fetch current conditions + 5-day forecast for a latitude/longitude.
export async function fetchWeather(latitude, longitude) {
  const { data } = await axios.get(FORECAST_URL, {
    params: {
      latitude,
      longitude,
      current:
        'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m',
      daily:
        'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max',
      temperature_unit: 'celsius',
      wind_speed_unit: 'kmh',
      timezone: 'auto',
      forecast_days: 5,
    },
  });
  return data;
}

// Convenience wrapper: resolve a city name, then fetch its weather.
// Throws an Error with a friendly message when the city is not found.
export async function fetchWeatherByCity(cityName) {
  const places = await searchCity(cityName);
  if (!places.length) {
    throw new Error(`City "${cityName}" not found. Please check the spelling and try again.`);
  }
  const place = places[0];
  const data = await fetchWeather(place.latitude, place.longitude);
  return {
    place: {
      name: place.name,
      country: place.country || '',
      admin1: place.admin1 || '',
      latitude: place.latitude,
      longitude: place.longitude,
    },
    weather: data,
  };
}
