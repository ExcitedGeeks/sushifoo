import { useState, useMemo, useCallback, useRef } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import SortControls from './components/SortControls';
import MapView from './components/MapView';
import RestaurantList from './components/RestaurantList';
import RestaurantDetail from './components/RestaurantDetail';
import { useRestaurants } from './hooks/useRestaurants';
import { usePlacesSearch } from './hooks/usePlacesSearch';
import { getDistanceMiles } from './utils/formatters';
import './App.css';

const API_KEY = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;

/**
 * Inner app component — must be a child of <APIProvider>
 * so that useMapsLibrary hooks have access to the Google Maps context.
 */
function AppInner() {
  // Search state
  const [searchCenter, setSearchCenter] = useState(null);
  const [searchResults, setSearchResults] = useState([]);

  // UI state
  const [sortBy, setSortBy] = useState('distance');
  const [selectedPlaceId, setSelectedPlaceId] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // Map ref for Places API
  const mapInstanceRef = useRef(null);

  // Hooks
  const { savedRestaurants, saveRestaurant } = useRestaurants();
  const { searchPlaces, isSearching, error } = usePlacesSearch();

  // Merge search results with saved user data
  const restaurants = useMemo(() => {
    return searchResults.map(result => {
      const saved = savedRestaurants.find(s => s.placeId === result.placeId);
      return saved ? { ...result, ...saved } : result;
    });
  }, [searchResults, savedRestaurants]);

  // Calculate distances from search center
  const distances = useMemo(() => {
    if (!searchCenter) return {};
    const map = {};
    restaurants.forEach(r => {
      map[r.placeId] = getDistanceMiles(searchCenter.lat, searchCenter.lng, r.lat, r.lng);
    });
    return map;
  }, [restaurants, searchCenter]);

  // Sort restaurants
  const sortedRestaurants = useMemo(() => {
    return [...restaurants].sort((a, b) => {
      switch (sortBy) {
        case 'rating': {
          const aRating = (a.businessRating || 0) + (a.foodRating || 0);
          const bRating = (b.businessRating || 0) + (b.foodRating || 0);
          return bRating - aRating;
        }
        case 'distance':
          return (distances[a.placeId] || Infinity) - (distances[b.placeId] || Infinity);
        case 'eelPrice':
          return (a.eelRollPrice || Infinity) - (b.eelRollPrice || Infinity);
        default:
          return 0;
      }
    });
  }, [restaurants, sortBy, distances]);

  // Selected restaurant for detail view
  const selectedRestaurant = restaurants.find(r => r.placeId === selectedPlaceId);

  // Handlers
  const handleSearch = useCallback(async (address, radiusMiles) => {
    if (!mapInstanceRef.current) {
      console.error('Map not ready yet');
      return;
    }
    const result = await searchPlaces(address, radiusMiles, mapInstanceRef.current);
    if (result.center) {
      setSearchCenter(result.center);
    }
    setSearchResults(result.restaurants);
    setSelectedPlaceId(null);
  }, [searchPlaces]);

  const handleSelectRestaurant = useCallback((placeId) => {
    setSelectedPlaceId(placeId);
    if (placeId) {
      setIsDetailOpen(true);
    }
  }, []);

  const handleMapSelect = useCallback((placeId) => {
    setSelectedPlaceId(placeId);
  }, []);

  const handleSave = useCallback(async (restaurantData) => {
    const saved = await saveRestaurant(restaurantData);
    setSearchResults(prev =>
      prev.map(r => r.placeId === saved.placeId ? { ...r, ...saved } : r)
    );
  }, [saveRestaurant]);

  const handleMapReady = useCallback((map) => {
    mapInstanceRef.current = map;
  }, []);

  return (
    <div className="app">
      <Header />
      <SearchBar onSearch={handleSearch} isSearching={isSearching} />
      {searchResults.length > 0 && (
        <SortControls sortBy={sortBy} onSortChange={setSortBy} />
      )}

      {error && <div className="app__error">{error}</div>}

      {isSearching && (
        <div className="app__loading">
          <span className="app__loading-spinner">🍣</span>
          Searching for sushi...
        </div>
      )}

      <div className="app__main">
        <div className="app__map-panel">
          <MapView
            center={searchCenter}
            zoom={searchCenter ? 13 : undefined}
            restaurants={restaurants}
            selectedPlaceId={selectedPlaceId}
            onSelectRestaurant={handleMapSelect}
            onMapReady={handleMapReady}
          />
        </div>
        <div className="app__list-panel">
          <RestaurantList
            restaurants={sortedRestaurants}
            distances={distances}
            selectedPlaceId={selectedPlaceId}
            onSelect={handleSelectRestaurant}
          />
        </div>
      </div>

      {isDetailOpen && selectedRestaurant && (
        <RestaurantDetail
          restaurant={selectedRestaurant}
          onSave={handleSave}
          onClose={() => setIsDetailOpen(false)}
        />
      )}
    </div>
  );
}

function App() {
  if (!API_KEY || API_KEY === 'your_key_here') {
    return (
      <div className="app">
        <Header />
        <div className="app__error">
          Please set your Google Maps API key in the <code>.env</code> file.
          See the README for setup instructions.
        </div>
      </div>
    );
  }

  return (
    <APIProvider apiKey={API_KEY}>
      <AppInner />
    </APIProvider>
  );
}

export default App;
