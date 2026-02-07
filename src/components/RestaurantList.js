import RestaurantCard from './RestaurantCard';
import './RestaurantList.css';

function RestaurantList({ restaurants, distances, selectedPlaceId, onSelect }) {
  if (restaurants.length === 0) {
    return (
      <div className="restaurant-list restaurant-list--empty">
        <div className="restaurant-list__empty-icon">🍱</div>
        <p className="restaurant-list__empty-text">
          Search for an address to find sushi restaurants nearby!
        </p>
      </div>
    );
  }

  return (
    <div className="restaurant-list">
      {restaurants.map((r) => (
        <RestaurantCard
          key={r.placeId}
          restaurant={r}
          distance={distances[r.placeId]}
          isSelected={r.placeId === selectedPlaceId}
          onClick={() => onSelect(r.placeId)}
        />
      ))}
    </div>
  );
}

export default RestaurantList;
