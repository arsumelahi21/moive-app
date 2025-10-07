const FAVORITES_KEY = 'movie_favorites';

export function saveFavorites(favorites: any[]) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }
}

export function loadFavorites() {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(FAVORITES_KEY);
  return data ? JSON.parse(data) : [];
}
