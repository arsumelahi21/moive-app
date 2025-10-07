'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import MovieCard from '@/components/MovieCard';
import { loadFavorites, saveFavorites } from '@/lib/localFavorites';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [searchTerm, setSearchTerm] = useState(''); // actual term used for search
  const [page, setPage] = useState(1);

  // --- Search Movies ---
  const {
    data: movies = [],
    isFetching,
    isError,
  } = useQuery({
    queryKey: ['search', searchTerm, page],
    queryFn: async () => {
      if (!searchTerm) return [];
      const { data } = await api.get(`/search?q=${searchTerm}&page=${page}`);
      return data;
    },
    keepPreviousData: true,
  });

  // --- Favorites ---
  const { data: favorites = [] } = useQuery({
    queryKey: ['favorites'],
    queryFn: async () => {
      const local = loadFavorites();
      const { data } = await api.get('/favorites');
      const merged = Array.from(
        new Map([...local, ...data].map((m) => [m.imdbID, m])).values()
      );
      saveFavorites(merged);
      return merged;
    },
  });

  const isFav = (id: string) => favorites.some((m: any) => m.imdbID === id);

  // --- Handlers ---
  const handleSearch = () => {
    if (query.trim() === '') return;
    setSearchTerm(query);
    setPage(1);
  };

  const handleNext = () => {
    setPage((p) => p + 1);
  };

  const handlePrev = () => {
    if (page > 1) setPage((p) => p - 1);
  };

  return (
    <div>
      {/* Search Bar */}
      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies..."
          className="border rounded px-4 py-2 flex-1"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Search
        </button>
      </div>

      {/* Loading / Error */}
      {isFetching && (
        <div className="flex justify-center items-center mt-10">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      )}

      {isError && (
        <div className="text-center text-red-500 mt-10">
          Error fetching movies. Please try again.
        </div>
      )}

      {/* Results */}
      {!isFetching && !isError && movies.length === 0 && searchTerm && (
        <div className="text-center text-gray-600 mt-10">
          No movies found for "{searchTerm}"
        </div>
      )}

      {!isFetching && movies.length > 0 && (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {movies.map((movie: any) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                isFavorite={isFav(movie.imdbID)}
              />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center gap-4 mt-6">
            <button
              onClick={handlePrev}
              disabled={page === 1}
              className={`px-4 py-2 rounded ${
                page === 1
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-gray-200 hover:bg-gray-300'
              }`}
            >
              Prev
            </button>
            <span className="text-sm text-gray-700">Page {page}</span>
            <button
              onClick={handleNext}
              disabled={movies.length < 10} // OMDb returns max 10 per page
              className={`px-4 py-2 rounded ${
                movies.length < 10
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-gray-200 hover:bg-gray-300'
              }`}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}
