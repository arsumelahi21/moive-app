import { Injectable } from '@nestjs/common';
import axios from 'axios';

interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
}

@Injectable()
export class MoviesService {
  private favorites: Movie[] = [];
  private readonly OMDB_API_KEY = process.env?.OMDB_API_KEY || "fb5aa81d";

  async searchMovies(query: string, page: number = 1): Promise<Movie[]> {
    const url = `https://www.omdbapi.com/?apikey=${this.OMDB_API_KEY}&s=${query}&page=${page}`;

    const { data } = await axios.get(url);
    return data.Search || [];
  }

  getFavorites(): Movie[] {
    return this.favorites;
  }

  addFavorite(movie: Movie) {
    if (!this.favorites.find((m) => m.imdbID === movie.imdbID)) {
      this.favorites.push(movie);
    }
  }

  removeFavorite(id: string) {
    this.favorites = this.favorites.filter((m) => m.imdbID !== id);
  }
}
