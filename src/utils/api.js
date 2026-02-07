const BASE_URL = '/api';

export async function fetchRestaurants() {
  const res = await fetch(`${BASE_URL}/restaurants`);
  return res.json();
}

export async function saveRestaurant(restaurant) {
  const res = await fetch(`${BASE_URL}/restaurants/${encodeURIComponent(restaurant.placeId)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(restaurant),
  });
  return res.json();
}

export async function deleteRestaurant(placeId) {
  await fetch(`${BASE_URL}/restaurants/${encodeURIComponent(placeId)}`, {
    method: 'DELETE',
  });
}
