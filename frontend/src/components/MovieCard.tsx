'use client';

import Image from 'next/image';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import { saveFavorites } from '@/lib/localFavorites';

export interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
}

interface Props {
  movie: Movie;
  isFavorite: boolean;
}

export default function MovieCard({ movie, isFavorite }: Props) {
  const queryClient = useQueryClient();

  // --- Add Favorite ---
  const addMutation = useMutation({
    mutationFn: (movie: Movie) => api.post('/favorites', movie),
    onSuccess: async () => {
      // Refetch + persist favorites
      const { data } = await api.get('/favorites');
      saveFavorites(data);
      await queryClient.invalidateQueries({ queryKey: ['favorites'] });
    },
  });

  // --- Remove Favorite ---
  const removeMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/favorites?id=${id}`),
    onSuccess: async () => {
      const { data } = await api.get('/favorites');
      saveFavorites(data);
      await queryClient.invalidateQueries({ queryKey: ['favorites'] });
    },
  });

  return (
    <div className="rounded-xl shadow-md hover:shadow-lg p-3 bg-white flex flex-col items-center transition-all duration-200">
      {/* Poster */}
      <div className="relative w-[150px] h-[220px] sm:w-[180px] sm:h-[260px] overflow-hidden rounded-lg">
        <Image
          src={movie.Poster !== 'N/A' ? movie.Poster : '/no-image.png'}
          alt={movie.Title}
          fill
          className="object-cover"
          unoptimized
        />
      </div>

      {/* Title + Year */}
      <div className="text-center mt-3">
        <h3 className="font-semibold text-base sm:text-lg line-clamp-2">{movie.Title}</h3>
        <p className="text-sm text-gray-500">{movie.Year}</p>
      </div>

      {/* Action Button */}
      <button
        onClick={() =>
          isFavorite
            ? removeMutation.mutate(movie.imdbID)
            : addMutation.mutate(movie)
        }
        className={`mt-3 px-4 py-2 w-full sm:w-auto rounded-lg text-sm font-medium transition-colors duration-200 ${
          isFavorite
            ? 'bg-red-500 hover:bg-red-600 text-white'
            : 'bg-blue-500 hover:bg-blue-600 text-white'
        }`}
      >
        {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
      </button>
    </div>
  );
}
