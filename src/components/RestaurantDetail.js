import { useState, useEffect } from 'react';
import StarRating from './StarRating';
import './RestaurantDetail.css';

function RestaurantDetail({ restaurant, onSave, onClose }) {
  const [businessRating, setBusinessRating] = useState(0);
  const [foodRating, setFoodRating] = useState(0);
  const [visitDate, setVisitDate] = useState('');
  const [eelRollPrice, setEelRollPrice] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (restaurant) {
      setBusinessRating(restaurant.businessRating || 0);
      setFoodRating(restaurant.foodRating || 0);
      setVisitDate(restaurant.visitDate || '');
      setEelRollPrice(restaurant.eelRollPrice != null ? String(restaurant.eelRollPrice) : '');
    }
  }, [restaurant]);

  if (!restaurant) return null;

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await onSave({
        ...restaurant,
        businessRating: businessRating || null,
        foodRating: foodRating || null,
        visitDate: visitDate || null,
        eelRollPrice: eelRollPrice ? Number(eelRollPrice) : null,
      });
      onClose();
    } catch (err) {
      console.error('Save failed:', err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="detail-overlay" onClick={onClose}>
      <div className="detail-modal" onClick={(e) => e.stopPropagation()}>
        <button className="detail-modal__close" onClick={onClose}>✕</button>

        {restaurant.photoUrl && (
          <div className="detail-modal__photo">
            <img src={restaurant.photoUrl} alt={restaurant.name} />
          </div>
        )}

        <div className="detail-modal__content">
          <h2 className="detail-modal__name">{restaurant.name}</h2>
          <p className="detail-modal__address">{restaurant.address}</p>

          <div className="detail-modal__links">
            {restaurant.phone && (
              <a href={`tel:${restaurant.phone}`} className="detail-modal__link">
                {restaurant.phone}
              </a>
            )}
            {restaurant.website && (
              <a href={restaurant.website} target="_blank" rel="noopener noreferrer" className="detail-modal__link">
                Website
              </a>
            )}
            {restaurant.googleMapsUrl && (
              <a href={restaurant.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="detail-modal__link">
                Google Maps
              </a>
            )}
          </div>

          <hr className="detail-modal__divider" />

          <div className="detail-modal__form">
            <div className="detail-modal__field">
              <label className="detail-modal__label">Business Rating</label>
              <StarRating value={businessRating} onChange={setBusinessRating} size="large" />
            </div>

            <div className="detail-modal__field">
              <label className="detail-modal__label">Food Rating</label>
              <StarRating value={foodRating} onChange={setFoodRating} size="large" />
            </div>

            <div className="detail-modal__field">
              <label className="detail-modal__label" htmlFor="visitDate">Date Visited</label>
              <input
                id="visitDate"
                className="detail-modal__input"
                type="date"
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
              />
            </div>

            <div className="detail-modal__field">
              <label className="detail-modal__label" htmlFor="eelPrice">Eel Roll Price ($)</label>
              <input
                id="eelPrice"
                className="detail-modal__input"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={eelRollPrice}
                onChange={(e) => setEelRollPrice(e.target.value)}
              />
            </div>
          </div>

          <button
            className="detail-modal__save"
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default RestaurantDetail;
