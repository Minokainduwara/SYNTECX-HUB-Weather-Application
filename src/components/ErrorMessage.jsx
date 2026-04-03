import React from 'react';
import './ErrorMessage.css';

/**
 * ErrorMessage — styled error banner.
 * Props:
 *   message: string
 *   onDismiss: () => void  (optional)
 */
const ErrorMessage = ({ message, onDismiss }) => {
  if (!message) return null;

  return (
    <div className="error-box" role="alert" aria-live="assertive">
      <span className="error-icon">⚠</span>
      <span className="error-text">{message}</span>
      {onDismiss && (
        <button className="error-dismiss" onClick={onDismiss} aria-label="Dismiss error">
          ✕
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
