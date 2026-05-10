const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/farms';

export const getFarms = async () => {
  const response = await fetch(API_BASE);
  if (!response.ok) throw new Error('Unable to load farms');
  return response.json();
};

export const getFarmById = async (id) => {
  const response = await fetch(`${API_BASE}/${id}`);
  if (!response.ok) throw new Error('Unable to load farm details');
  return response.json();
};

export const createFarm = async (farm) => {
  const response = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(farm),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Could not create farm');
  }
  return response.json();
};
