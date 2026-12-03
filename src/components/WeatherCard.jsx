import { formatLocalTime, formatTemp, getWeatherInfo, iconUrl } from '../utils/weather';

// Main current-conditions card: city, local time, big icon, temperature,
// condition, feels-like, and the °C / °F toggle.
export default function WeatherCard({ place, weather, unit, onToggleUnit }) {
  const current = weather.current;
  const { description, icon } = getWeatherInfo(current.weather_code, current.is_day);
  const timezone = weather.timezone;

  return (
    <section className="weather-card">
      <div className="weather-card-top">
        <div>
          <h2>
            {place.name}
            {place.admin1 ? `, ${place.admin1}` : ''}
          </h2>
          <p className="country">{place.country}</p>
          <p className="local-time">
            {formatLocalTime(timezone)}
            {timezone ? ` · ${timezone}` : ''}
          </p>
        </div>
        <div className="unit-toggle" role="group" aria-label="Temperature unit">
          <button
            type="button"
            className={unit === 'C' ? 'active' : ''}
            onClick={() => onToggleUnit('C')}
          >
            °C
          </button>
          <button
            type="button"
            className={unit === 'F' ? 'active' : ''}
            onClick={() => onToggleUnit('F')}
          >
            °F
          </button>
        </div>
      </div>

      <div className="weather-card-main">
        <img
          className="weather-icon"
          src={iconUrl(icon)}
          alt={description}
          width="120"
          height="120"
        />
        <div>
          <p className="temperature">{formatTemp(current.temperature_2m, unit)}</p>
          <p className="condition">{description}</p>
          <p className="feels-like">
            Feels like {formatTemp(current.apparent_temperature, unit)}
          </p>
        </div>
      </div>
    </section>
  );
}
