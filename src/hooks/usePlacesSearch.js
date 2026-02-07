import { useState, useCallback } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import { geocodeAddress, searchSushiRestaurants, getPlaceDetails, placeToRestaurant } from '../utils/googlePlaces';
import { milesToMeters } from '../utils/formatters';

export function usePlacesSearch() {
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState(null);

  // Load the Places and Geocoding libraries via the vis.gl hook
  const placesLib = useMapsLibrary('places');
  const geocodingLib = useMapsLibrary('geocoding');

  const searchPlaces = useCallback(async (address, radiusMiles, map) => {
    if (!placesLib || !geocodingLib) {
      setError('Google Maps libraries are still loading. Please try again.');
      return { center: null, restaurants: [] };
    }

    setIsSearching(true);
    setError(null);

    try {
      const center = await geocodeAddress(address, geocodingLib);
      const radiusMeters = milesToMeters(radiusMiles);
      const basicResults = await searchSushiRestaurants(center.lat, center.lng, radiusMeters, map, placesLib);

      const restaurants = await Promise.all(
        basicResults.map(async (result) => {
          try {
            const details = await getPlaceDetails(result.place_id, map, placesLib);
            return placeToRestaurant(result, details);
          } catch {
            return {
              placeId: result.place_id,
              name: result.name,
              address: result.vicinity || '',
              phone: null,
              website: null,
              googleMapsUrl: null,
              photoUrl: result.photos && result.photos[0]
                ? result.photos[0].getUrl({ maxWidth: 400 })
                : null,
              lat: result.geometry.location.lat(),
              lng: result.geometry.location.lng(),
              businessRating: null,
              foodRating: null,
              visitDate: null,
              eelRollPrice: null,
            };
          }
        })
      );

      return { center, restaurants };
    } catch (err) {
      setError(err.message);
      return { center: null, restaurants: [] };
    } finally {
      setIsSearching(false);
    }
  }, [placesLib, geocodingLib]);

  return { searchPlaces, isSearching, error };
}
