/**
 * Geocode an address string to {lat, lng}.
 * @param {string} address
 * @param {google.maps.GeocodingLibrary} geocodingLib - from useMapsLibrary('geocoding')
 */
export function geocodeAddress(address, geocodingLib) {
  return new Promise((resolve, reject) => {
    const geocoder = new geocodingLib.Geocoder();
    geocoder.geocode({ address }, (results, status) => {
      if (status === 'OK' && results[0]) {
        const loc = results[0].geometry.location;
        resolve({ lat: loc.lat(), lng: loc.lng() });
      } else {
        reject(new Error(`Geocoding failed: ${status}`));
      }
    });
  });
}

/**
 * Search for sushi restaurants near a location using Places API.
 * @param {google.maps.PlacesLibrary} placesLib - from useMapsLibrary('places')
 */
export function searchSushiRestaurants(lat, lng, radiusMeters, map, placesLib) {
  return new Promise((resolve, reject) => {
    const service = new placesLib.PlacesService(map);
    const request = {
      location: { lat, lng },
      radius: radiusMeters,
      type: 'restaurant',
      keyword: 'sushi',
    };

    service.nearbySearch(request, (results, status) => {
      if (status === placesLib.PlacesServiceStatus.OK) {
        resolve(results);
      } else if (status === placesLib.PlacesServiceStatus.ZERO_RESULTS) {
        resolve([]);
      } else {
        reject(new Error(`Places search failed: ${status}`));
      }
    });
  });
}

/**
 * Get detailed info for a place by placeId.
 * @param {google.maps.PlacesLibrary} placesLib - from useMapsLibrary('places')
 */
export function getPlaceDetails(placeId, map, placesLib) {
  return new Promise((resolve, reject) => {
    const service = new placesLib.PlacesService(map);
    service.getDetails(
      {
        placeId,
        fields: [
          'place_id', 'name', 'formatted_address', 'formatted_phone_number',
          'website', 'url', 'photos', 'geometry',
        ],
      },
      (place, status) => {
        if (status === placesLib.PlacesServiceStatus.OK) {
          resolve(place);
        } else {
          reject(new Error(`Place details failed: ${status}`));
        }
      }
    );
  });
}

/**
 * Convert a Places API result + details into our restaurant data shape.
 */
export function placeToRestaurant(basicResult, details) {
  const photo = details.photos && details.photos[0]
    ? details.photos[0].getUrl({ maxWidth: 400 })
    : null;

  return {
    placeId: details.place_id,
    name: details.name,
    address: details.formatted_address,
    phone: details.formatted_phone_number || null,
    website: details.website || null,
    googleMapsUrl: details.url || null,
    photoUrl: photo,
    lat: details.geometry.location.lat(),
    lng: details.geometry.location.lng(),
    businessRating: null,
    foodRating: null,
    visitDate: null,
    eelRollPrice: null,
  };
}
