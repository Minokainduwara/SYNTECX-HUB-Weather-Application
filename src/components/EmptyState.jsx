import React from 'react';
import './EmptyState.css';

/**
 * EmptyState — shown before the first search.
 */
const EmptyState = () => (
  <div className="empty-state" role="status">
    <div className="empty-icon">🌤️</div>
    <p className="empty-title">No city selected</p>
    <p className="empty-sub">Search for a city or use your current location to see the weather.</p>
  </div>
);

export default EmptyState;
