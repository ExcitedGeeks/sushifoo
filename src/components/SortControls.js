import './SortControls.css';

const SORT_OPTIONS = [
  { key: 'distance', label: 'Distance' },
  { key: 'rating', label: 'Rating' },
  { key: 'eelPrice', label: 'Eel Roll Price' },
];

function SortControls({ sortBy, onSortChange }) {
  return (
    <div className="sort-controls">
      <span className="sort-controls__label">Sort by:</span>
      <div className="sort-controls__buttons">
        {SORT_OPTIONS.map(opt => (
          <button
            key={opt.key}
            className={`sort-controls__btn ${sortBy === opt.key ? 'sort-controls__btn--active' : ''}`}
            onClick={() => onSortChange(opt.key)}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SortControls;
