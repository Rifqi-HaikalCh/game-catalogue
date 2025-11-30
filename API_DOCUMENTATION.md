# API Documentation

## RAWG API Integration

Website ini menggunakan [RAWG Video Games Database API](https://rawg.io/apidocs) untuk mendapatkan data game.

## Base Configuration

```typescript
Base URL: https://api.rawg.io/api
API Key: 0f6a388925064fb2a6662d8aeb28eba1
```

## Available Endpoints

### 1. Get Games List

**Endpoint:** `GET /games`

**Description:** Mendapatkan daftar game dengan berbagai filter

**Query Parameters:**
```typescript
{
  page?: number;              // Page number (default: 1)
  page_size?: number;         // Results per page (default: 20, max: 40)
  search?: string;            // Search query
  search_precise?: boolean;   // Disable fuzzy search
  search_exact?: boolean;     // Exact match only
  parent_platforms?: string;  // Filter by parent platforms (comma-separated IDs)
  platforms?: string;         // Filter by platforms (comma-separated IDs)
  stores?: string;            // Filter by stores
  developers?: string;        // Filter by developers
  publishers?: string;        // Filter by publishers
  genres?: string;            // Filter by genres (comma-separated IDs)
  tags?: string;              // Filter by tags
  creators?: string;          // Filter by creators
  dates?: string;             // Filter by release date range (YYYY-MM-DD,YYYY-MM-DD)
  updated?: string;           // Filter by update date
  platforms_count?: number;   // Filter by platforms count
  metacritic?: string;        // Filter by metacritic score (e.g., "80,100")
  exclude_collection?: number;
  exclude_additions?: boolean;
  exclude_parents?: boolean;
  exclude_game_series?: boolean;
  exclude_stores?: string;
  ordering?: string;          // Sort order (see Ordering section)
}
```

**Ordering Options:**
- `name` - Sort by name A-Z
- `-name` - Sort by name Z-A
- `released` - Sort by release date (oldest first)
- `-released` - Sort by release date (newest first)
- `added` - Sort by date added (oldest first)
- `-added` - Sort by date added (newest first)
- `created` - Sort by creation date
- `-created` - Sort by creation date (newest first)
- `updated` - Sort by update date
- `-updated` - Sort by update date (newest first)
- `rating` - Sort by rating (lowest first)
- `-rating` - Sort by rating (highest first)
- `metacritic` - Sort by metacritic (lowest first)
- `-metacritic` - Sort by metacritic (highest first)

**Response:**
```typescript
{
  count: number;
  next: string | null;
  previous: string | null;
  results: Game[];
}
```

**Example Usage:**
```typescript
// Get top rated games
const topRated = await gamesApi.getGames({
  ordering: '-rating',
  page_size: 12,
  metacritic: '80,100'
});

// Search games
const searchResults = await gamesApi.getGames({
  search: 'witcher',
  page_size: 20
});

// Get games by genre
const actionGames = await gamesApi.getGames({
  genres: '4', // Action genre ID
  ordering: '-rating'
});
```

---

### 2. Get Game Details

**Endpoint:** `GET /games/{id}`

**Description:** Mendapatkan detail lengkap sebuah game

**Parameters:**
- `id` (path) - Game ID (integer)

**Response:**
```typescript
{
  id: number;
  slug: string;
  name: string;
  name_original: string;
  description: string;           // HTML format
  metacritic: number;
  released: string;              // YYYY-MM-DD
  tba: boolean;
  updated: string;               // ISO 8601
  background_image: string;      // URL
  background_image_additional: string;
  website: string;
  rating: number;                // 0-5
  rating_top: number;
  ratings: Rating[];
  playtime: number;              // Average playtime in hours
  screenshots_count: number;
  movies_count: number;
  platforms: PlatformDetail[];
  genres: Genre[];
  stores: StoreDetail[];
  developers: Developer[];
  publishers: Publisher[];
  esrb_rating: EsrbRating;
  // ... dan field lainnya
}
```

**Example Usage:**
```typescript
const gameDetails = await gamesApi.getGameById(3498);
console.log(gameDetails.name); // "Grand Theft Auto V"
```

---

### 3. Get Game Screenshots

**Endpoint:** `GET /games/{id}/screenshots`

**Description:** Mendapatkan screenshot dari sebuah game

**Parameters:**
- `id` (path) - Game ID (integer)

**Response:**
```typescript
{
  count: number;
  next: string | null;
  previous: string | null;
  results: [
    {
      id: number;
      image: string;      // URL
      width: number;
      height: number;
      is_deleted: boolean;
    }
  ]
}
```

**Example Usage:**
```typescript
const screenshots = await gamesApi.getGameScreenshots(3498);
screenshots.results.forEach(screenshot => {
  console.log(screenshot.image); // Screenshot URL
});
```

---

### 4. Get Game Movies/Trailers

**Endpoint:** `GET /games/{id}/movies`

**Description:** Mendapatkan video trailer dari sebuah game

**Parameters:**
- `id` (path) - Game ID (integer)

**Response:**
```typescript
{
  count: number;
  next: string | null;
  previous: string | null;
  results: [
    {
      id: number;
      name: string;
      preview: string;    // Preview image URL
      data: {
        "480": string;    // 480p video URL
        "max": string;    // Max quality video URL
      }
    }
  ]
}
```

**Example Usage:**
```typescript
const trailers = await gamesApi.getGameMovies(3498);
const firstTrailer = trailers.results[0];
console.log(firstTrailer.data.max); // HD trailer URL
```

---

### 5. Get Genres

**Endpoint:** `GET /genres`

**Description:** Mendapatkan daftar semua genre game

**Response:**
```typescript
{
  count: number;
  next: string | null;
  previous: string | null;
  results: [
    {
      id: number;
      name: string;
      slug: string;
      games_count: number;
      image_background: string;
    }
  ]
}
```

**Example Usage:**
```typescript
const genres = await gamesApi.getGenres();
genres.results.forEach(genre => {
  console.log(`${genre.name} (${genre.games_count} games)`);
});
```

---

### 6. Get Genre Details

**Endpoint:** `GET /genres/{id}`

**Description:** Mendapatkan detail sebuah genre

**Parameters:**
- `id` (path) - Genre ID (integer)

**Example Usage:**
```typescript
const actionGenre = await gamesApi.getGenreById(4);
console.log(actionGenre.name); // "Action"
```

---

## Custom API Functions

Project ini menyediakan helper functions di `lib/api/games.ts`:

### getTrendingGames()

```typescript
getTrendingGames(pageSize: number = 12): Promise<GamesResponse>
```

Mendapatkan trending games (sorted by recently added)

**Example:**
```typescript
const trending = await gamesApi.getTrendingGames(8);
```

---

### getTopRatedGames()

```typescript
getTopRatedGames(pageSize: number = 12): Promise<GamesResponse>
```

Mendapatkan top rated games (rating tertinggi, metacritic 80-100)

**Example:**
```typescript
const topRated = await gamesApi.getTopRatedGames(12);
```

---

### getUpcomingGames()

```typescript
getUpcomingGames(pageSize: number = 12): Promise<GamesResponse>
```

Mendapatkan upcoming games (3 bulan ke depan)

**Example:**
```typescript
const upcoming = await gamesApi.getUpcomingGames(10);
```

---

### getFeaturedGames()

```typescript
getFeaturedGames(pageSize: number = 12): Promise<GamesResponse>
```

Mendapatkan featured games (highest metacritic 70-100)

**Example:**
```typescript
const featured = await gamesApi.getFeaturedGames(6);
```

---

### searchGames()

```typescript
searchGames(query: string, pageSize: number = 20): Promise<GamesResponse>
```

Search games by name

**Example:**
```typescript
const results = await gamesApi.searchGames('cyberpunk', 20);
```

---

### getGamesByGenre()

```typescript
getGamesByGenre(genreId: string, pageSize: number = 12): Promise<GamesResponse>
```

Get games by specific genre

**Example:**
```typescript
const rpgGames = await gamesApi.getGamesByGenre('5', 12); // RPG genre
```

---

## Common Genre IDs

```typescript
const GENRE_IDS = {
  ACTION: '4',
  INDIE: '51',
  ADVENTURE: '3',
  RPG: '5',
  STRATEGY: '10',
  SHOOTER: '2',
  CASUAL: '40',
  SIMULATION: '14',
  PUZZLE: '7',
  ARCADE: '11',
  PLATFORMER: '83',
  RACING: '1',
  MASSIVELY_MULTIPLAYER: '59',
  SPORTS: '15',
  FIGHTING: '6',
  FAMILY: '19',
  BOARD_GAMES: '28',
  EDUCATIONAL: '34',
  CARD: '17'
};
```

---

## Common Platform IDs

```typescript
const PLATFORM_IDS = {
  PC: '4',
  PLAYSTATION_5: '187',
  PLAYSTATION_4: '18',
  XBOX_ONE: '1',
  XBOX_SERIES_X: '186',
  NINTENDO_SWITCH: '7',
  IOS: '3',
  ANDROID: '21',
  MACOS: '5',
  LINUX: '6'
};

// Parent Platform IDs
const PARENT_PLATFORM_IDS = {
  PC: '1',
  PLAYSTATION: '2',
  XBOX: '3',
  IOS: '4',
  ANDROID: '8',
  APPLE_MACINTOSH: '5',
  LINUX: '6',
  NINTENDO: '7'
};
```

---

## Error Handling

API client menggunakan Axios interceptors untuk handle errors:

```typescript
// In lib/api/client.ts
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);
```

**Common Error Responses:**

- `400 Bad Request` - Invalid parameters
- `401 Unauthorized` - Invalid or missing API key
- `404 Not Found` - Resource not found
- `429 Too Many Requests` - Rate limit exceeded
- `500 Internal Server Error` - Server error

**Example Error Handling:**

```typescript
try {
  const game = await gamesApi.getGameById(999999);
} catch (error) {
  if (error.response?.status === 404) {
    console.log('Game not found');
  } else {
    console.error('Error fetching game:', error);
  }
}
```

---

## Rate Limiting

RAWG API has rate limiting. Best practices:

1. Cache responses when possible
2. Implement request throttling
3. Handle 429 errors gracefully
4. Use pagination wisely

---

## Tips & Best Practices

### 1. Optimize Page Size

```typescript
// Don't fetch too many at once
const games = await gamesApi.getGames({
  page_size: 20 // Sweet spot for performance
});
```

### 2. Use Specific Filters

```typescript
// More specific = faster response
const games = await gamesApi.getGames({
  genres: '4',
  platforms: '4',
  metacritic: '75,100',
  ordering: '-rating'
});
```

### 3. Parallel Requests

```typescript
// Fetch multiple endpoints in parallel
const [trending, topRated, upcoming] = await Promise.all([
  gamesApi.getTrendingGames(8),
  gamesApi.getTopRatedGames(8),
  gamesApi.getUpcomingGames(8)
]);
```

### 4. Error Boundaries

```typescript
// Always wrap in try-catch
try {
  const games = await gamesApi.getGames();
  return games;
} catch (error) {
  console.error('Error:', error);
  return { results: [], count: 0, next: null, previous: null };
}
```

---

## Example: Complete Flow

```typescript
// Homepage data fetching
async function getHomeData() {
  try {
    // Parallel fetch for better performance
    const [trending, topRated, upcoming, featured] = await Promise.all([
      gamesApi.getTrendingGames(8),
      gamesApi.getTopRatedGames(8),
      gamesApi.getUpcomingGames(8),
      gamesApi.getFeaturedGames(6)
    ]);

    return {
      trendingGames: trending.results,
      topRatedGames: topRated.results,
      upcomingGames: upcoming.results,
      featuredGames: featured.results,
      heroGame: trending.results[0]
    };
  } catch (error) {
    console.error('Error fetching home data:', error);
    // Return empty data instead of crashing
    return {
      trendingGames: [],
      topRatedGames: [],
      upcomingGames: [],
      featuredGames: [],
      heroGame: null
    };
  }
}
```

---

## Resources

- [RAWG API Documentation](https://rawg.io/apidocs)
- [Get API Key](https://rawg.io/login?forward=developer)
- [API Status](https://status.rawg.io/)
