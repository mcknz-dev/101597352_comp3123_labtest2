// WMO weather-code mapping: description + OpenWeatherMap icon code.
// Icons are served from https://openweathermap.org/img/wn/{icon}@2x.png
export const WEATHER_CODES = {
  0: { description: 'Clear sky', icon: '01' },
  1: { description: 'Mainly clear', icon: '01' },
  2: { description: 'Partly cloudy', icon: '02' },
  3: { description: 'Overcast', icon: '04' },
  45: { description: 'Foggy', icon: '50' },
  48: { description: 'Depositing rime fog', icon: '50' },
  51: { description: 'Light drizzle', icon: '09' },
  53: { description: 'Moderate drizzle', icon: '09' },
  55: { description: 'Dense drizzle', icon: '09' },
  56: { description: 'Light freezing drizzle', icon: '09' },
  57: { description: 'Dense freezing drizzle', icon: '09' },
  61: { description: 'Slight rain', icon: '10' },
  63: { description: 'Moderate rain', icon: '10' },
  65: { description: 'Heavy rain', icon: '10' },
  66: { description: 'Light freezing rain', icon: '13' },
  67: { description: 'Heavy freezing rain', icon: '13' },
  71: { description: 'Slight snowfall', icon: '13' },
  73: { description: 'Moderate snowfall', icon: '13' },
  75: { description: 'Heavy snowfall', icon: '13' },
  77: { description: 'Snow grains', icon: '13' },
  80: { description: 'Slight rain showers', icon: '09' },
  81: { description: 'Moderate rain showers', icon: '09' },
  82: { description: 'Violent rain showers', icon: '09' },
  85: { description: 'Slight snow showers', icon: '13' },
  86: { description: 'Heavy snow showers', icon: '13' },
  95: { description: 'Thunderstorm', icon: '11' },
  96: { description: 'Thunderstorm with slight hail', icon: '11' },
  99: { description: 'Thunderstorm with heavy hail', icon: '11' },
};

export function getWeatherInfo(code, isDay = 1) {
  const entry = WEATHER_CODES[code] || { description: 'Unknown conditions', icon: '02' };
  const suffix = isDay ? 'd' : 'n';
  return {
    description: entry.description,
    icon: `${entry.icon}${suffix}`,
  };
}

export function iconUrl(iconCode) {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

export function toFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

export function formatTemp(celsius, unit) {
  if (celsius === null || celsius === undefined) return '--';
  const value = unit === 'F' ? toFahrenheit(celsius) : celsius;
  return `${Math.round(value)}°${unit}`;
}

export function windDirectionLabel(degrees) {
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  return dirs[Math.round(degrees / 22.5) % 16];
}

export function formatTime(isoString, timezone) {
  if (!isoString) return '--';
  return new Date(isoString).toLocaleTimeString('en-CA', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: timezone,
  });
}

export function formatDay(isoDate) {
  return new Date(`${isoDate}T12:00:00`).toLocaleDateString('en-CA', { weekday: 'short' });
}

export function formatLocalTime(timezone) {
  if (!timezone) return '';
  return new Date().toLocaleString('en-CA', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZone: timezone,
  });
}

// Theme key used to pick a background gradient: clear / cloudy / rain /
// snow / thunder / fog, split by day and night.
export function themeFor(code, isDay) {
  const rain = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82];
  const snow = [71, 73, 75, 77, 85, 86];
  const thunder = [95, 96, 99];
  const fog = [45, 48];
  let kind = 'clear';
  if (thunder.includes(code)) kind = 'thunder';
  else if (snow.includes(code)) kind = 'snow';
  else if (rain.includes(code)) kind = 'rain';
  else if (fog.includes(code)) kind = 'fog';
  else if ([2, 3].includes(code)) kind = 'cloudy';
  return isDay ? `${kind}-day` : `${kind}-night`;
}
