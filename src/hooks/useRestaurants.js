import { useState, useEffect, useCallback } from 'react';
import { fetchRestaurants as apiFetch, saveRestaurant as apiSave, deleteRestaurant as apiDelete } from '../utils/api';

export function useRestaurants() {
  const [savedRestaurants, setSavedRestaurants] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    apiFetch()
      .then(setSavedRestaurants)
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, []);

  const saveRestaurant = useCallback(async (restaurant) => {
    const saved = await apiSave(restaurant);
    setSavedRestaurants(prev => {
      const idx = prev.findIndex(r => r.placeId === saved.placeId);
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = saved;
        return updated;
      }
      return [...prev, saved];
    });
    return saved;
  }, []);

  const removeRestaurant = useCallback(async (placeId) => {
    await apiDelete(placeId);
    setSavedRestaurants(prev => prev.filter(r => r.placeId !== placeId));
  }, []);

  return { savedRestaurants, saveRestaurant, removeRestaurant, isLoading };
}
