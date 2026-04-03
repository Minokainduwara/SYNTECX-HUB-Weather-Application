import React from 'react';
import './UnitToggle.css';

/**
 * UnitToggle — switches between Celsius and Fahrenheit.
 * Props:
 *   unit: 'C' | 'F'
 *   onChange: (unit: 'C' | 'F') => void
 */
const UnitToggle = ({ unit, onChange }) => (
  <div className="unit-toggle" role="group" aria-label="Temperature unit">
    <button
      className={`unit-btn${unit === 'C' ? ' active' : ''}`}
      onClick={() => onChange('C')}
      aria-pressed={unit === 'C'}
    >
      °C
    </button>
    <button
      className={`unit-btn${unit === 'F' ? ' active' : ''}`}
      onClick={() => onChange('F')}
      aria-pressed={unit === 'F'}
    >
      °F
    </button>
  </div>
);

export default UnitToggle;
