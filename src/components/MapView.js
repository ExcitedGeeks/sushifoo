import { useRef, useCallback } from 'react';
import { Map, AdvancedMarker, InfoWindow, useMap } from '@vis.gl/react-google-maps';
import './MapView.css';

const DEFAULT_CENTER = { lat: 39.8283, lng: -98.5795 }; // Center of US
const DEFAULT_ZOOM = 4;

function MapView({ center, zoom, restaurants, selectedPlaceId, onSelectRestaurant, onMapReady }) {
  const map = useMap();
  const mapRef = useRef(null);

  const handleMapIdle = useCallback(() => {
    if (map && !mapRef.current) {
      mapRef.current = map;
      onMapReady && onMapReady(map);
    }
  }, [map, onMapReady]);

  const selectedRestaurant = restaurants.find(r => r.placeId === selectedPlaceId);

  return (
    <div className="map-view">
      <Map
        defaultCenter={center || DEFAULT_CENTER}
        defaultZoom={zoom || DEFAULT_ZOOM}
        center={center || undefined}
        zoom={zoom || undefined}
        mapId="sushifoo-map"
        gestureHandling="greedy"
        disableDefaultUI={false}
        onIdle={handleMapIdle}
      >
        {restaurants.map((r) => (
          <AdvancedMarker
            key={r.placeId}
            position={{ lat: r.lat, lng: r.lng }}
            onClick={() => onSelectRestaurant(r.placeId)}
            title={r.name}
          >
            <div className="map-view__pin">🍣</div>
          </AdvancedMarker>
        ))}

        {selectedRestaurant && (
          <InfoWindow
            position={{ lat: selectedRestaurant.lat, lng: selectedRestaurant.lng }}
            onCloseClick={() => onSelectRestaurant(null)}
            pixelOffset={[0, -35]}
          >
            <div className="map-view__info">
              <strong>{selectedRestaurant.name}</strong>
              <p>{selectedRestaurant.address}</p>
            </div>
          </InfoWindow>
        )}
      </Map>
    </div>
  );
}

export default MapView;
