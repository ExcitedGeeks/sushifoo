import { useState } from 'react';
import './SearchBar.css';

function SearchBar({ onSearch, isSearching }) {
  const [address, setAddress] = useState('');
  const [radius, setRadius] = useState(5);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!address.trim()) return;
    onSearch(address.trim(), radius);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-bar__input-group">
        <label className="search-bar__label" htmlFor="address">Address</label>
        <input
          id="address"
          className="search-bar__input"
          type="text"
          placeholder="Enter an address..."
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </div>

      <div className="search-bar__slider-group">
        <label className="search-bar__label" htmlFor="radius">
          Radius: <strong>{radius} mi</strong>
        </label>
        <input
          id="radius"
          className="search-bar__slider"
          type="range"
          min="1"
          max="25"
          value={radius}
          onChange={(e) => setRadius(Number(e.target.value))}
        />
      </div>

      <button
        className="search-bar__button"
        type="submit"
        disabled={isSearching || !address.trim()}
      >
        {isSearching ? 'Searching...' : 'Find Sushi!'}
      </button>
    </form>
  );
}

export default SearchBar;
