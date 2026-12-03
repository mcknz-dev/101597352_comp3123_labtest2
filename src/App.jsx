import { useCallback, useEffect, useState } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import DetailsGrid from './components/DetailsGrid';
import Forecast from './components/Forecast';
import { fetchWeatherByCity } from './services/weatherService';
import { themeFor } from './utils/weather';
import './App.css';

const DEFAULT_CITY = 'Toronto';
const MAX_RECENT = 5;
const RECENT_KEY = 'labtest2-recent-searches';

function loadRecent() {
  try {
    const stored = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
    return Array.isArray(stored) ? stored.slice(0, MAX_RECENT) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [city, setCity] = useState(DEFAULT_CITY);
  const [weather, setWeather] = useState(null);
  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [unit, setUnit] = useState('C');
  const [recent, setRecent] = useState(loadRecent);

  // Fetch weather whenever the selected city changes.
  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const result = await fetchWeatherByCity(city);
        if (cancelled) return;
        setPlace(result.place);
        setWeather(result.weather);
        setRecent((prev) => {
          const next = [
            result.place.name,
            ...prev.filter((name) => name.toLowerCase() !== result.place.name.toLowerCase()),
          ].slice(0, MAX_RECENT);
          localStorage.setItem(RECENT_KEY, JSON.stringify(next));
          return next;
        });
      } catch (err) {
        if (cancelled) return;
        setError(
          err.response
            ? 'Could not reach the weather service. Please check your connection and try again.'
            : err.message || 'Something went wrong while loading the weather.',
        );
        setWeather(null);
        setPlace(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [city]);

  const handleSearch = useCallback((searchedCity) => {
    setCity(searchedCity);
  }, []);

  // Background colour changes with the weather (clear, cloudy, rain, snow, thunder, fog, day/night).
  const theme = weather ? themeFor(weather.current.weather_code, weather.current.is_day) : 'clear-day';

  return (
    <div className={`app theme-${theme}`}>
      <main className="container">
        <header className="header">
          <h1>Weather App</h1>
          <p className="subtitle">Search for a city to see the current weather and forecast</p>
        </header>

        <SearchBar onSearch={handleSearch} loading={loading} />

        {recent.length > 0 && (
          <div className="recent">
            <span>Recent:</span>
            {recent.map((name) => (
              <button
                key={name}
                type="button"
                className="recent-chip"
                onClick={() => setCity(name)}
              >
                {name}
              </button>
            ))}
          </div>
        )}

        {loading && (
          <div className="state-card" role="status">
            <p className="spinner" aria-hidden="true">⏳</p>
            <p>Loading weather for {city}...</p>
          </div>
        )}

        {!loading && error && (
          <div className="state-card error-card" role="alert">
            <p className="error-title">Couldn&apos;t load the weather</p>
            <p>{error}</p>
            <button type="button" onClick={() => setCity(DEFAULT_CITY)}>
              Back to {DEFAULT_CITY}
            </button>
          </div>
        )}

        {!loading && !error && weather && place && (
          <>
            <WeatherCard place={place} weather={weather} unit={unit} onToggleUnit={setUnit} />
            <DetailsGrid weather={weather} />
            <Forecast daily={weather.daily} unit={unit} />
          </>
        )}

        {!loading && !error && !weather && (
          <div className="state-card" role="status">
            <p>No weather data yet. Search for a city above to get started.</p>
          </div>
        )}
      </main>
    </div>
  );
}
