const API_KEY  = process.env.REACT_APP_WEATHER_API_KEY || 'bd5e378503939ddaee76f12ad7a97608';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const fetchWeatherByCity = async (city) => {
  const [weatherRes, forecastRes] = await Promise.all([
    fetch(`${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}`),
    fetch(`${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}`),
  ]);

  if (!weatherRes.ok) {
    const err = await weatherRes.json().catch(() => ({}));
    throw new Error(
      err.message
        ? `${err.message} (code ${weatherRes.status})`
        : `City not found. Please check the spelling and try again.`
    );
  }

  const [weather, forecast] = await Promise.all([
    weatherRes.json(),
    forecastRes.json(),
  ]);

  return { weather, forecast };
};

export const fetchWeatherByCoords = async (lat, lon) => {
  const [weatherRes, forecastRes] = await Promise.all([
    fetch(`${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}`),
    fetch(`${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}`),
  ]);

  if (!weatherRes.ok) {
    throw new Error('Unable to fetch weather for your location.');
  }

  const [weather, forecast] = await Promise.all([
    weatherRes.json(),
    forecastRes.json(),
  ]);

  return { weather, forecast };
};
