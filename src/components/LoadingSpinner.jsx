import React from 'react';
import './LoadingSpinner.css';

/**
 * LoadingSpinner — full-screen centered loading indicator.
 */
const LoadingSpinner = () => (
  <div className="loading-screen" role="status" aria-label="Loading weather data">
    <div className="spinner" />
    <p className="loading-text">Fetching weather…</p>
  </div>
);

export default LoadingSpinner;
