import StarRating from './StarRating';
import { formatDistance, formatPrice } from '../utils/formatters';
import './RestaurantCard.css';

function RestaurantCard({ restaurant, distance, onClick, isSelected }) {
  return (
    <div
      className={`restaurant-card ${isSelected ? 'restaurant-card--selected' : ''}`}
      onClick={onClick}
    >
      <div className="restaurant-card__photo">
        {restaurant.photoUrl ? (
          <img src={restaurant.photoUrl} alt={restaurant.name} />
        ) : (
          <div className="restaurant-card__photo-placeholder">🍣</div>
        )}
      </div>

      <div className="restaurant-card__info">
        <h3 className="restaurant-card__name">{restaurant.name}</h3>
        <p className="restaurant-card__address">{restaurant.address}</p>

        <div className="restaurant-card__meta">
          <span className="restaurant-card__distance">
            {formatDistance(distance)}
          </span>

          {restaurant.eelRollPrice != null && (
            <span className="restaurant-card__price">
              Eel Roll: {formatPrice(restaurant.eelRollPrice)}
            </span>
          )}
        </div>

        {(restaurant.businessRating || restaurant.foodRating) && (
          <div className="restaurant-card__ratings">
            {restaurant.businessRating && (
              <div className="restaurant-card__rating-row">
                <span className="restaurant-card__rating-label">Biz:</span>
                <StarRating value={restaurant.businessRating} readOnly size="small" />
              </div>
            )}
            {restaurant.foodRating && (
              <div className="restaurant-card__rating-row">
                <span className="restaurant-card__rating-label">Food:</span>
                <StarRating value={restaurant.foodRating} readOnly size="small" />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default RestaurantCard;
