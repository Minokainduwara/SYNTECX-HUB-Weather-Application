import { useState, useEffect, useCallback } from 'react';
import { fetchWeatherByCity, fetchWeatherByCoords } from '../utils/api';

/**
 * useWeather – custom hook that manages all weather state and API calls.
 *
 * Returns:
 *   weather      – current weather data object (or null)
 *   forecast     – 5-day forecast data object (or null)
 *   loading      – boolean
 *   error        – error message string (or null)
 *   search(city) – trigger a city search
 *   geoLocate()  – trigger geolocation-based fetch
 *   unit         – 'C' | 'F'
 *   setUnit      – toggle unit
 */
const useWeather = (initialCity = 'London') => {
  const [weather,  setWeather]  = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState(null);
  const [unit,     setUnit]     = useState('C');
  const [query,    setQuery]    = useState(initialCity);

  const loadByCity = useCallback(async (city) => {
    if (!city.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const { weather: w, forecast: f } = await fetchWeatherByCity(city);
      setWeather(w);
      setForecast(f);
    } catch (err) {
      setError(err.message);
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const geoLocate = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }
    setLoading(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const { weather: w, forecast: f } = await fetchWeatherByCoords(
            coords.latitude, coords.longitude
          );
          setWeather(w);
          setForecast(f);
          // Sync the visible city input to the resolved city name
          setQuery(w.name);
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      },
      (posErr) => {
        setError(`Location access denied: ${posErr.message}`);
        setLoading(false);
      }
    );
  }, []);

  // Run on initial mount and whenever query changes
  useEffect(() => {
    loadByCity(query);
  }, [query, loadByCity]);

  const search = useCallback((city) => {
    const trimmed = city.trim();
    if (trimmed) setQuery(trimmed);
  }, []);

  return { weather, forecast, loading, error, unit, setUnit, search, geoLocate, query };
};

export default useWeather;
