// ─── Weather icon map (OpenWeatherMap icon codes → emoji) ───────────────────
export const WEATHER_ICONS = {
  '01d': '☀️',  '01n': '🌙',
  '02d': '⛅',  '02n': '⛅',
  '03d': '☁️',  '03n': '☁️',
  '04d': '☁️',  '04n': '☁️',
  '09d': '🌧️', '09n': '🌧️',
  '10d': '🌦️', '10n': '🌧️',
  '11d': '⛈️', '11n': '⛈️',
  '13d': '❄️',  '13n': '❄️',
  '50d': '🌫️', '50n': '🌫️',
};

export const DAY_NAMES = [
  'Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday',
];

export const kelvinToCelsius    = (k) => Math.round(k - 273.15);
export const kelvinToFahrenheit = (k) => Math.round((k - 273.15) * 9 / 5 + 32);

export const formatTemp = (kelvin, unit) =>
  unit === 'C'
    ? `${kelvinToCelsius(kelvin)}°C`
    : `${kelvinToFahrenheit(kelvin)}°F`;

export const formatTempValue = (kelvin, unit) =>
  unit === 'C' ? kelvinToCelsius(kelvin) : kelvinToFahrenheit(kelvin);

export const getWeatherIcon = (code) => WEATHER_ICONS[code] || '🌤️';

export const formatTime = (unixTs) =>
  new Date(unixTs * 1000).toLocaleTimeString([], {
    hour: '2-digit', minute: '2-digit', hour12: true,
  });

export const getDayName = (unixTs) => DAY_NAMES[new Date(unixTs * 1000).getDay()];

export const getWindDirection = (deg) => {
  const dirs = ['N','NE','E','SE','S','SW','W','NW'];
  return dirs[Math.round(deg / 45) % 8];
};

export const groupForecastByDay = (list) => {
  const map = {};
  list.forEach((item) => {
    const d = new Date(item.dt * 1000);
    const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    if (!map[key]) {
      map[key] = { dt: item.dt, temps: [], icons: [], descs: [], items: [] };
    }
    map[key].temps.push(item.main.temp);
    map[key].icons.push(item.weather[0].icon);
    map[key].descs.push(item.weather[0].description);
    map[key].items.push(item);
  });
  return Object.values(map).slice(1, 6);
};

export const formatVisibility = (meters) => {
  if (meters >= 1000) return `${(meters / 1000).toFixed(1)} km`;
  return `${meters} m`;
};
