import { formatTime, windDirectionLabel } from '../utils/weather';

// Grid of extra current-conditions details.
export default function DetailsGrid({ weather }) {
  const current = weather.current;
  const daily = weather.daily;
  const timezone = weather.timezone;

  const details = [
    { label: 'Humidity', value: `${current.relative_humidity_2m}%` },
    { label: 'Pressure', value: `${Math.round(current.pressure_msl)} hPa` },
    {
      label: 'Wind',
      value: `${Math.round(current.wind_speed_10m)} km/h ${windDirectionLabel(current.wind_direction_10m)}`,
    },
    { label: 'Cloud cover', value: `${current.cloud_cover}%` },
    { label: 'Precipitation', value: `${current.precipitation} mm` },
    { label: 'Sunrise', value: formatTime(daily.sunrise?.[0], timezone) },
    { label: 'Sunset', value: formatTime(daily.sunset?.[0], timezone) },
    {
      label: 'Precip. chance today',
      value: `${daily.precipitation_probability_max?.[0] ?? '--'}%`,
    },
  ];

  return (
    <section className="details-grid" aria-label="Weather details">
      {details.map((d) => (
        <div className="detail" key={d.label}>
          <span className="detail-label">{d.label}</span>
          <span className="detail-value">{d.value}</span>
        </div>
      ))}
    </section>
  );
}
