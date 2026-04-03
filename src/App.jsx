import React, { useState } from 'react';
import useWeather from './hooks/useWeather';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import ErrorMessage from './components/ErrorMessage';
import LoadingSpinner from './components/LoadingSpinner';
import UnitToggle from './components/UnitToggle';
import EmptyState from './components/EmptyState';
import './App.css';

/**
 * App — root component.
 * Composes all sub-components and wires them to the useWeather hook.
 */
const App = () => {
  const [unit, setUnit] = useState('C');
  const { weather, forecast, loading, error, search, locateMe } = useWeather('London');

  const clearError = () => {}; // errors auto-clear on next search

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <span className="app-logo">⛅</span>
        <h1 className="app-title">Forecast</h1>
        <UnitToggle unit={unit} onChange={setUnit} />
      </header>

      {/* Search */}
      <SearchBar onSearch={search} onLocate={locateMe} loading={loading} />

      {/* Error */}
      <ErrorMessage message={error} onDismiss={clearError} />

      {/* Loading */}
      {loading && <LoadingSpinner />}

      {/* Weather content */}
      {!loading && weather && (
        <main>
          <CurrentWeather data={weather} unit={unit} />
          <HourlyForecast list={forecast?.list} unit={unit} />
          <DailyForecast list={forecast?.list} unit={unit} />
        </main>
      )}

      {/* Empty state */}
      {!loading && !weather && !error && <EmptyState />}

      {/* Footer */}
      <footer className="app-footer">
        Data provided by{' '}
        <a
          href="https://openweathermap.org"
          target="_blank"
          rel="noreferrer"
        >
          OpenWeatherMap
        </a>
      </footer>
    </div>
  );
};

export default App;
