import React, { useState } from 'react';
import './SearchBar.css';

const SearchBar = ({ onSearch, onGeoLocate, loading, initialValue = '' }) => {
  const [input, setInput] = useState(initialValue);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) onSearch(input.trim());
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit} role="search">
      <div className="search-input-wrap">
        <span className="search-icon" aria-hidden="true">🔍</span>
        <input
          type="text"
          className="search-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search city…"
          aria-label="City search"
          disabled={loading}
        />
      </div>
      <button
        type="submit"
        className="btn btn-primary"
        disabled={loading || !input.trim()}
        aria-label="Search"
      >
        {loading ? <span className="btn-spinner" /> : 'Search'}
      </button>
      <button
        type="button"
        className="btn btn-geo"
        onClick={onGeoLocate}
        disabled={loading}
        aria-label="Use my location"
        title="Use my location"
      >
        📍
      </button>
    </form>
  );
};

export default SearchBar;
