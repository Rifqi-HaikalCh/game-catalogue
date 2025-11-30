import { apiClient } from './client';
import type {
  GamesResponse,
  Game,
  GameFilters,
  ScreenshotsResponse,
  MoviesResponse,
  GenresResponse,
} from '@/types';

export const gamesApi = {
  // Get list of games
  getGames: async (filters?: GameFilters): Promise<GamesResponse> => {
    const response = await apiClient.get<GamesResponse>('/games', {
      params: filters,
    });
    return response.data;
  },

  // Get game details by ID
  getGameById: async (id: number): Promise<Game> => {
    const response = await apiClient.get<Game>(`/games/${id}`);
    return response.data;
  },

  // Get game screenshots
  getGameScreenshots: async (id: number): Promise<ScreenshotsResponse> => {
    const response = await apiClient.get<ScreenshotsResponse>(
      `/games/${id}/screenshots`
    );
    return response.data;
  },

  // Get game movies/trailers
  getGameMovies: async (id: number): Promise<MoviesResponse> => {
    const response = await apiClient.get<MoviesResponse>(`/games/${id}/movies`);
    return response.data;
  },

  // Get all genres
  getGenres: async (): Promise<GenresResponse> => {
    const response = await apiClient.get<GenresResponse>('/genres');
    return response.data;
  },

  // Get genre by ID
  getGenreById: async (id: number) => {
    const response = await apiClient.get(`/genres/${id}`);
    return response.data;
  },

  // Get trending games (using ordering by added/rating)
  getTrendingGames: async (pageSize: number = 12): Promise<GamesResponse> => {
    return gamesApi.getGames({
      ordering: '-added',
      page_size: pageSize,
    });
  },

  // Get top rated games
  getTopRatedGames: async (pageSize: number = 12): Promise<GamesResponse> => {
    return gamesApi.getGames({
      ordering: '-rating',
      page_size: pageSize,
      metacritic: '80,100',
    });
  },

  // Get upcoming games
  getUpcomingGames: async (pageSize: number = 12): Promise<GamesResponse> => {
    const today = new Date();
    const nextMonth = new Date();
    nextMonth.setMonth(nextMonth.getMonth() + 3);

    const formatDate = (date: Date) => {
      return date.toISOString().split('T')[0];
    };

    return gamesApi.getGames({
      dates: `${formatDate(today)},${formatDate(nextMonth)}`,
      ordering: 'released',
      page_size: pageSize,
    });
  },

  // Get games on sale (using metacritic as proxy for popular games)
  getFeaturedGames: async (pageSize: number = 12): Promise<GamesResponse> => {
    return gamesApi.getGames({
      ordering: '-metacritic',
      page_size: pageSize,
      metacritic: '70,100',
    });
  },

  // Search games
  searchGames: async (
    query: string,
    pageSize: number = 20
  ): Promise<GamesResponse> => {
    return gamesApi.getGames({
      search: query,
      page_size: pageSize,
      search_precise: true,
    });
  },

  // Get games by genre
  getGamesByGenre: async (
    genreId: string,
    pageSize: number = 12
  ): Promise<GamesResponse> => {
    return gamesApi.getGames({
      genres: genreId,
      ordering: '-rating',
      page_size: pageSize,
    });
  },
};
