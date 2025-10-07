'use client';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import MovieCard from '@/components/MovieCard';

export default function FavoritesPage() {
  const { data: favorites = [] } = useQuery({
    queryKey: ['favorites'],
    queryFn: async () => (await api.get('/favorites')).data,
  });

  if (favorites.length === 0)
    return <p className="text-center text-gray-600 mt-10">No favorites yet 🎬</p>;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {favorites.map((movie: any) => (
        <MovieCard key={movie.imdbID} movie={movie} isFavorite />
      ))}
    </div>
  );
}
