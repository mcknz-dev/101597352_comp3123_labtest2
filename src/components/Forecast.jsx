import { formatDay, formatTemp, getWeatherInfo, iconUrl } from '../utils/weather';

// 5-day forecast: day name, condition icon, high/low, precipitation chance.
export default function Forecast({ daily, unit }) {
  if (!daily?.time?.length) return null;

  return (
    <section className="forecast">
      <h3>5-Day Forecast</h3>
      <div className="forecast-list">
        {daily.time.map((date, i) => {
          const { description, icon } = getWeatherInfo(daily.weather_code[i], 1);
          return (
            <article className="forecast-day" key={date}>
              <span className="forecast-date">{i === 0 ? 'Today' : formatDay(date)}</span>
              <img src={iconUrl(icon)} alt={description} title={description} width="56" height="56" />
              <span className="forecast-temps">
                {formatTemp(daily.temperature_2m_max[i], unit)} /{' '}
                {formatTemp(daily.temperature_2m_min[i], unit)}
              </span>
              <span className="forecast-precip">
                💧 {daily.precipitation_probability_max?.[i] ?? '--'}%
              </span>
            </article>
          );
        })}
      </div>
    </section>
  );
}
