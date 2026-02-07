import { useState } from 'react';
import './StarRating.css';

function StarRating({ value = 0, onChange, readOnly = false, size = 'medium' }) {
  const [hoverValue, setHoverValue] = useState(0);

  return (
    <div className={`star-rating star-rating--${size} ${readOnly ? 'star-rating--readonly' : ''}`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`star-rating__star ${
            (hoverValue || value) >= star ? 'star-rating__star--filled' : ''
          }`}
          onClick={() => !readOnly && onChange && onChange(star)}
          onMouseEnter={() => !readOnly && setHoverValue(star)}
          onMouseLeave={() => !readOnly && setHoverValue(0)}
          role={readOnly ? 'img' : 'button'}
          aria-label={`${star} star${star !== 1 ? 's' : ''}`}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default StarRating;
