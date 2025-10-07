import { Controller, Get, Post, Delete, Query, Body } from '@nestjs/common';
import { MoviesService } from './movies.service';

@Controller('movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @Get('search')
  async search(@Query('q') query: string, @Query('page') page = 1) {
    return this.moviesService.searchMovies(query, Number(page));
  }

  @Get('favorites')
  getFavorites() {
    return this.moviesService.getFavorites();
  }

  @Post('favorites')
  addFavorite(@Body() movie: any) {
    this.moviesService.addFavorite(movie);
    return { success: true };
  }

  @Delete('favorites')
  removeFavorite(@Query('id') id: string) {
    this.moviesService.removeFavorite(id);
    return { success: true };
  }
}
