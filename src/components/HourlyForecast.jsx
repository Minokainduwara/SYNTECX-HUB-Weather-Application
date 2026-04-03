import React from 'react';
import { getWeatherIcon, formatTime, formatTempValue } from '../utils/weatherUtils';
import './HourlyForecast.css';

const HourlyForecast = ({ list, unit }) => {
  const hourly = list.slice(0, 8);

  return (
    <section className="hourly-section" aria-label="Hourly forecast">
      <h2 className="section-title">Hourly</h2>
      <div className="hourly-scroll" role="list">
        {hourly.map((item) => (
          <div key={item.dt} className="hour-card" role="listitem">
            <span className="hour-time">{formatTime(item.dt)}</span>
            <span
              className="hour-icon"
              role="img"
              aria-label={item.weather[0].description}
            >
              {getWeatherIcon(item.weather[0].icon)}
            </span>
            <span className="hour-temp">
              {formatTempValue(item.main.temp, unit)}°
            </span>
            <span className="hour-pop" title="Chance of precipitation">
              {item.pop > 0 ? `${Math.round(item.pop * 100)}%` : ''}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HourlyForecast;
