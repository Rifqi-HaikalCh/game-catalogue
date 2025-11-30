# Project Structure

## Directory Tree

```
game_catalogue/
│
├── app/                          # Next.js App Router
│   ├── game/
│   │   └── [id]/
│   │       └── page.tsx         # Dynamic game detail page
│   ├── browse/
│   │   └── page.tsx             # Browse all games
│   ├── news/
│   │   └── page.tsx             # News page
│   ├── layout.tsx               # Root layout with Navbar & Footer
│   ├── page.tsx                 # Homepage
│   ├── loading.tsx              # Global loading state
│   ├── error.tsx                # Global error boundary
│   ├── not-found.tsx            # 404 page
│   └── globals.css              # Global styles & Tailwind directives
│
├── components/                   # React components
│   ├── layout/
│   │   ├── Navbar.tsx           # Navigation bar with search
│   │   └── Footer.tsx           # Footer with links & social
│   │
│   ├── ui/
│   │   ├── GameCard.tsx         # Game card component
│   │   ├── HeroSection.tsx      # Hero banner component
│   │   ├── LoadingSpinner.tsx   # Loading indicator
│   │   └── ScrollToTop.tsx      # Scroll to top button
│   │
│   ├── sections/
│   │   ├── GameSection.tsx      # Section for game grid
│   │   └── FeaturedSection.tsx  # Featured games section
│   │
│   └── index.ts                 # Component exports
│
├── lib/                          # Libraries & utilities
│   ├── api/
│   │   ├── client.ts            # Axios client configuration
│   │   ├── games.ts             # Game API functions
│   │   └── index.ts             # API exports
│   │
│   └── utils/
│       ├── format.ts            # Formatting utilities
│       ├── cn.ts                # ClassNames utility
│       └── index.ts             # Utils exports
│
├── types/                        # TypeScript type definitions
│   ├── game.ts                  # Game-related types
│   └── index.ts                 # Type exports
│
├── public/                       # Static assets
│
├── .env.local                    # Environment variables
├── .eslintrc.json               # ESLint configuration
├── .gitignore                   # Git ignore rules
├── next.config.js               # Next.js configuration
├── package.json                 # Dependencies & scripts
├── postcss.config.js            # PostCSS configuration
├── tailwind.config.ts           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
├── README.md                    # Project documentation
└── STRUCTURE.md                 # This file
```

## File Descriptions

### App Router (`/app`)

#### Pages
- **`page.tsx`**: Homepage dengan hero section, featured games, trending games, top rated, dan upcoming games
- **`game/[id]/page.tsx`**: Halaman detail game dengan screenshot, info lengkap, dan similar games
- **`browse/page.tsx`**: Browse semua game dengan infinite scroll/pagination
- **`news/page.tsx`**: Placeholder untuk halaman news

#### Special Files
- **`layout.tsx`**: Root layout yang membungkus semua halaman dengan Navbar, Footer, dan ScrollToTop
- **`loading.tsx`**: Loading UI yang ditampilkan saat fetching data
- **`error.tsx`**: Error boundary untuk handle runtime errors
- **`not-found.tsx`**: Custom 404 page
- **`globals.css`**: Global CSS dengan Tailwind directives, custom scrollbar, dan animations

### Components (`/components`)

#### Layout Components
- **`Navbar.tsx`**:
  - Fixed navigation bar
  - Logo dan navigation links (Discover, Browse, News)
  - Search functionality (toggle)
  - Sign in button
  - Responsive design
  - Framer Motion animations

- **`Footer.tsx`**:
  - Company, Support, dan Community links
  - Social media icons (Twitter, GitHub, LinkedIn)
  - Copyright info
  - Fully responsive

#### UI Components
- **`GameCard.tsx`**:
  - Display game info dalam card format
  - Background image dengan hover effect
  - Metacritic score badge
  - Platform icons
  - Rating stars
  - Genre tags
  - Stagger animations based on index

- **`HeroSection.tsx`**:
  - Large hero banner untuk featured game
  - Background image dengan gradient overlays
  - Game title, description, price
  - CTA buttons (Pre-purchase, Wishlist)
  - Smooth entrance animations

- **`LoadingSpinner.tsx`**:
  - Animated loading spinner
  - Centered full-screen layout
  - Rotating animation

- **`ScrollToTop.tsx`**:
  - Floating button di bottom-right
  - Muncul setelah scroll > 300px
  - Smooth scroll to top
  - AnimatePresence untuk smooth mount/unmount

#### Section Components
- **`GameSection.tsx`**:
  - Wrapper untuk menampilkan grid of games
  - Section title dengan optional "View More" button
  - Responsive grid (1-4 columns)
  - Uses GameCard component

- **`FeaturedSection.tsx`**:
  - Special section untuk featured/sale games
  - Larger cards dengan price display
  - Discount badges
  - 3-column grid

### API Layer (`/lib/api`)

- **`client.ts`**:
  - Axios instance configuration
  - Base URL dan API key setup
  - Request/response interceptors
  - Error handling

- **`games.ts`**:
  - `getGames()` - Get games dengan filters
  - `getGameById()` - Get detail game by ID
  - `getGameScreenshots()` - Get game screenshots
  - `getGameMovies()` - Get game trailers
  - `getGenres()` - Get all genres
  - `getTrendingGames()` - Get trending games (ordered by added)
  - `getTopRatedGames()` - Get top rated (metacritic 80-100)
  - `getUpcomingGames()` - Get upcoming games (next 3 months)
  - `getFeaturedGames()` - Get featured games
  - `searchGames()` - Search games by query
  - `getGamesByGenre()` - Get games by genre

### Utilities (`/lib/utils`)

- **`format.ts`**:
  - `formatPrice()` - Format ke IDR currency
  - `formatDate()` - Format date ke Indonesia locale
  - `formatRating()` - Format rating to 1 decimal
  - `formatMetacritic()` - Format metacritic score
  - `getMetacriticColor()` - Get color based on score
  - `truncateText()` - Truncate long text
  - `getPlatformIcon()` - Get emoji icon for platform

- **`cn.ts`**:
  - ClassNames utility menggunakan clsx
  - Untuk conditional className merging

### Types (`/types`)

- **`game.ts`**:
  - `Game` - Main game interface
  - `Rating`, `EsrbRating` - Rating types
  - `Platform`, `PlatformDetail` - Platform types
  - `Genre`, `Store`, `Tag` - Taxonomy types
  - `Screenshot`, `Movie` - Media types
  - `Publisher`, `Developer` - Company types
  - `GamesResponse`, `GenresResponse`, etc. - API response types
  - `GameFilters` - Query parameters untuk filtering

## Configuration Files

### `next.config.js`
- Image optimization untuk `media.rawg.io`
- Remote patterns configuration

### `tailwind.config.ts`
- Custom colors (primary, secondary, accent, highlight)
- Custom font family (Inter)
- Content paths untuk purging

### `tsconfig.json`
- TypeScript compiler options
- Path aliases (`@/*` untuk root)
- Strict mode enabled

### `.env.local`
- `NEXT_PUBLIC_RAWG_API_KEY` - RAWG API key
- `NEXT_PUBLIC_RAWG_API_URL` - RAWG API base URL

## Data Flow

### Homepage
1. `app/page.tsx` calls `getHomeData()`
2. `getHomeData()` fetches data dari 4 endpoints (parallel):
   - Trending games
   - Top rated games
   - Upcoming games
   - Featured games
3. Data dikirim ke components:
   - `HeroSection` - First trending game
   - `FeaturedSection` - Featured games
   - `GameSection` - Untuk setiap kategori
4. Each `GameSection` renders multiple `GameCard`

### Game Detail Page
1. `app/game/[id]/page.tsx` receives `id` param
2. `getGameData()` fetches:
   - Game details
   - Screenshots
   - Similar games
3. Displays:
   - Hero with game image
   - Game info (title, meta, description)
   - Screenshots grid
   - Sidebar with details
   - Similar games section

### Browse Page
1. Client-side data fetching dengan `useState`/`useEffect`
2. Load games dengan pagination
3. "Load More" button untuk fetch page berikutnya
4. Infinite scroll capability

## Animation Strategy

### Framer Motion Usage

1. **Initial Load Animations**:
   - Navbar: Slide from top
   - Hero: Fade + slide from bottom
   - Cards: Stagger animation with delay

2. **Hover Effects**:
   - Buttons: Scale up
   - Cards: Translate Y up, scale images
   - Links: Color transition

3. **Scroll Animations**:
   - Section headers: Fade + slide when in viewport
   - ScrollToTop: Fade in/out based on scroll position

4. **Page Transitions**:
   - Error/Loading states: Fade animations
   - Modal/Overlay: Scale + fade

## Styling Strategy

### Tailwind CSS
- Utility-first approach
- Custom color palette untuk gaming theme
- Responsive breakpoints (sm, md, lg, xl)
- Custom scrollbar styling

### CSS Organization
- Global styles in `globals.css`
- Component-specific styles with Tailwind classes
- Custom animations dengan @keyframes
- Gradient utilities

## Performance Optimizations

1. **Image Optimization**:
   - Next.js Image component dengan lazy loading
   - Proper sizes attribute untuk responsive images
   - Remote pattern configuration

2. **Data Fetching**:
   - Server-side rendering untuk SEO
   - Parallel data fetching dengan Promise.all
   - Error boundaries untuk graceful failures

3. **Code Splitting**:
   - Automatic dengan Next.js App Router
   - Dynamic imports untuk heavy components (if needed)

4. **Caching**:
   - Browser caching untuk images
   - API response caching (dapat ditambahkan)

## Future Enhancements

1. **Features**:
   - Working search functionality
   - Genre filtering
   - Platform filtering
   - User authentication
   - Favorites/Wishlist
   - Game reviews & ratings
   - Advanced sorting options

2. **Performance**:
   - Implement Redis caching
   - Image CDN
   - Database untuk user data
   - API rate limiting handling

3. **UX Improvements**:
   - Skeleton loading states
   - Optimistic UI updates
   - Better error messages
   - Toast notifications
   - Modal untuk quick game preview

4. **Accessibility**:
   - ARIA labels
   - Keyboard navigation
   - Screen reader support
   - Focus management
