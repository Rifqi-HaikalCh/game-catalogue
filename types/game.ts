export interface Game {
  id: number;
  slug: string;
  name: string;
  name_original: string;
  description?: string;
  metacritic?: number;
  released: string;
  tba: boolean;
  updated: string;
  background_image: string;
  background_image_additional?: string;
  website?: string;
  rating: number;
  rating_top: number;
  ratings: Rating[];
  reactions?: Record<string, number>;
  added: number;
  added_by_status?: Record<string, number>;
  playtime: number;
  screenshots_count: number;
  movies_count: number;
  creators_count: number;
  achievements_count: number;
  parent_achievements_count?: string;
  reddit_url?: string;
  reddit_name?: string;
  reddit_description?: string;
  reddit_logo?: string;
  reddit_count?: number;
  twitch_count?: string;
  youtube_count?: string;
  reviews_text_count?: string;
  ratings_count: number;
  suggestions_count: number;
  alternative_names?: string[];
  metacritic_url?: string;
  parents_count: number;
  additions_count: number;
  game_series_count: number;
  esrb_rating?: EsrbRating;
  platforms: PlatformDetail[];
  genres?: Genre[];
  stores?: StoreDetail[];
  tags?: Tag[];
  short_screenshots?: Screenshot[];
  publishers?: Publisher[];
  developers?: Developer[];
}

export interface Rating {
  id: number;
  title: string;
  count: number;
  percent: number;
}

export interface EsrbRating {
  id: number;
  slug: string;
  name: string;
}

export interface Platform {
  id: number;
  slug: string;
  name: string;
}

export interface PlatformDetail {
  platform: Platform;
  released_at: string;
  requirements?: {
    minimum?: string;
    recommended?: string;
  };
}

export interface Genre {
  id: number;
  name: string;
  slug: string;
  games_count?: number;
  image_background?: string;
}

export interface Store {
  id: number;
  name: string;
  slug: string;
  domain?: string;
  games_count?: number;
  image_background?: string;
}

export interface StoreDetail {
  id: number;
  url: string;
  store: Store;
}

export interface Tag {
  id: number;
  name: string;
  slug: string;
  language: string;
  games_count: number;
  image_background: string;
}

export interface Screenshot {
  id: number;
  image: string;
}

export interface DetailedScreenshot {
  id: number;
  image: string;
  width: number;
  height: number;
  is_deleted: boolean;
}

export interface Movie {
  id: number;
  name: string;
  preview: string;
  data: {
    480?: string;
    max?: string;
  };
}

export interface Publisher {
  id: number;
  name: string;
  slug: string;
  games_count?: number;
  image_background?: string;
}

export interface Developer {
  id: number;
  name: string;
  slug: string;
  games_count?: number;
  image_background?: string;
}

export interface GamesResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Game[];
}

export interface GenresResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Genre[];
}

export interface ScreenshotsResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: DetailedScreenshot[];
}

export interface MoviesResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Movie[];
}

export interface GameFilters {
  page?: number;
  page_size?: number;
  search?: string;
  search_precise?: boolean;
  search_exact?: boolean;
  parent_platforms?: string;
  platforms?: string;
  stores?: string;
  developers?: string;
  publishers?: string;
  genres?: string;
  tags?: string;
  creators?: string;
  dates?: string;
  updated?: string;
  platforms_count?: number;
  metacritic?: string;
  exclude_collection?: number;
  exclude_additions?: boolean;
  exclude_parents?: boolean;
  exclude_game_series?: boolean;
  exclude_stores?: string;
  ordering?: string;
}
