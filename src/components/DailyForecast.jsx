import React from 'react';
import {
  getWeatherIcon, getDayName, formatTempValue, groupForecastByDay,
} from '../utils/weatherUtils';
import './DailyForecast.css';

const DailyForecast = ({ list, unit }) => {
  const days = groupForecastByDay(list);

  return (
    <section className="daily-section" aria-label="5-day forecast">
      <h2 className="section-title">5-day forecast</h2>
      <ul className="daily-list" role="list">
        {days.map((day) => {
          const hi  = Math.max(...day.temps);
          const lo  = Math.min(...day.temps);
          const mid = Math.floor(day.icons.length / 2);
          const ic  = day.icons[mid];
          const desc = day.descs[mid];
          const range = formatTempValue(hi, unit) - formatTempValue(lo, unit);

          return (
            <li key={day.dt} className="daily-row" role="listitem">
              <span className="daily-day">{getDayName(day.dt)}</span>
              <span
                className="daily-icon"
                role="img"
                aria-label={desc}
              >
                {getWeatherIcon(ic)}
              </span>
              <span className="daily-desc">{desc}</span>
              <div className="daily-bar-wrap">
                <span className="daily-lo">{formatTempValue(lo, unit)}°</span>
                <div className="daily-bar" aria-hidden="true">
                  <div
                    className="daily-bar-fill"
                    style={{ width: `${Math.min(100, range * 4)}%` }}
                  />
                </div>
                <span className="daily-hi">{formatTempValue(hi, unit)}°</span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default DailyForecast;
