import React from 'react';
import {
  getWeatherIcon, formatTemp, formatTempValue,
  formatTime, getWindDirection, formatVisibility,
} from '../utils/weatherUtils';
import './CurrentWeather.css';

const StatCard = ({ label, value }) => (
  <div className="stat-card">
    <span className="stat-label">{label}</span>
    <span className="stat-value">{value}</span>
  </div>
);

const CurrentWeather = ({ data, unit }) => {
  const { name, sys, main, weather, wind, visibility, dt } = data;
  const w = weather[0];

  return (
    <section className="current-weather" aria-label="Current weather">
      <div className="cw-glow" aria-hidden="true" />

      <div className="cw-header">
        <div>
          <h1 className="cw-city">{name}</h1>
          <p className="cw-country">{sys.country}</p>
        </div>
        <time className="cw-time" dateTime={new Date(dt * 1000).toISOString()}>
          {formatTime(dt)}
        </time>
      </div>

      <div className="cw-main">
        <span className="cw-icon" role="img" aria-label={w.description}>
          {getWeatherIcon(w.icon)}
        </span>
        <div>
          <div className="cw-temp">
            {formatTempValue(main.temp, unit)}
            <sup className="cw-unit">°{unit}</sup>
          </div>
          <p className="cw-desc">{w.description}</p>
        </div>
      </div>

      <div className="cw-range">
        <span>H: {formatTemp(main.temp_max, unit)}</span>
        <span className="cw-range-sep" />
        <span>L: {formatTemp(main.temp_min, unit)}</span>
        <span className="cw-range-sep" />
        <span>Feels like {formatTemp(main.feels_like, unit)}</span>
      </div>

      <div className="cw-stats">
        <StatCard label="Humidity"    value={`${main.humidity}%`} />
        <StatCard label="Wind"        value={`${Math.round(wind.speed)} m/s ${getWindDirection(wind.deg)}`} />
        <StatCard label="Pressure"    value={`${main.pressure} hPa`} />
        <StatCard label="Visibility"  value={formatVisibility(visibility)} />
        <StatCard label="Sunrise"     value={formatTime(sys.sunrise)} />
        <StatCard label="Sunset"      value={formatTime(sys.sunset)} />
      </div>
    </section>
  );
};

export default CurrentWeather;
