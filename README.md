# GameHub - Game Catalogue Website

Website katalog game yang dibangun menggunakan Next.js 15, TypeScript, Tailwind CSS, dan Framer Motion dengan integrasi RAWG API.

## Features

- **Modern UI/UX**: Desain yang terinspirasi dari Steam dengan animasi yang smooth
- **Responsive Design**: Tampilan optimal di semua ukuran layar
- **Real-time Data**: Menggunakan RAWG API untuk mendapatkan data game terbaru
- **Smooth Animations**: Implementasi Framer Motion untuk animasi yang menarik
- **Multiple Pages**:
  - Home: Hero section, trending games, top rated, upcoming games
  - Browse: Katalog lengkap dengan pagination
  - Game Detail: Informasi lengkap tentang game
  - News: Halaman berita (placeholder)

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **API Client**: Axios
- **API**: RAWG Video Games Database API

## Project Structure

```
game_catalogue/
├── app/                      # Next.js App Router pages
│   ├── game/[id]/           # Dynamic game detail page
│   ├── browse/              # Browse all games page
│   ├── news/                # News page
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   ├── loading.tsx          # Loading state
│   ├── error.tsx            # Error page
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── layout/              # Layout components
│   │   └── Navbar.tsx
│   ├── sections/            # Section components
│   │   ├── GameSection.tsx
│   │   └── FeaturedSection.tsx
│   └── ui/                  # UI components
│       ├── GameCard.tsx
│       ├── HeroSection.tsx
│       └── LoadingSpinner.tsx
├── lib/                     # Utilities and libraries
│   ├── api/                 # API services
│   │   ├── client.ts
│   │   └── games.ts
│   └── utils/               # Utility functions
│       ├── format.ts
│       └── cn.ts
├── types/                   # TypeScript type definitions
│   ├── game.ts
│   └── index.ts
└── public/                  # Static assets
```

## Getting Started

### Prerequisites

- Node.js 18.17 atau lebih baru
- npm atau yarn atau pnpm

### Installation

1. Clone atau download project ini

2. Install dependencies:
```bash
npm install
```

3. File `.env.local` sudah dikonfigurasi dengan API key RAWG

4. Jalankan development server:
```bash
npm run dev
```

5. Buka [http://localhost:3000](http://localhost:3000) di browser

## Available Scripts

- `npm run dev` - Menjalankan development server
- `npm run build` - Build aplikasi untuk production
- `npm run start` - Menjalankan production server
- `npm run lint` - Menjalankan ESLint

## API Integration

Website ini menggunakan [RAWG Video Games Database API](https://rawg.io/apidocs).

### Available Endpoints

- `GET /games` - Mendapatkan daftar game
- `GET /games/{id}` - Mendapatkan detail game
- `GET /games/{id}/screenshots` - Mendapatkan screenshot game
- `GET /games/{id}/movies` - Mendapatkan trailer game
- `GET /genres` - Mendapatkan daftar genre

### Custom API Functions

File `lib/api/games.ts` menyediakan berbagai helper functions:

- `getGames()` - Get games dengan filter
- `getGameById()` - Get detail game
- `getTrendingGames()` - Get trending games
- `getTopRatedGames()` - Get top rated games
- `getUpcomingGames()` - Get upcoming games
- `getFeaturedGames()` - Get featured games
- `searchGames()` - Search games
- `getGamesByGenre()` - Get games by genre

## Components

### Layout Components

- **Navbar**: Navigation bar dengan search functionality

### UI Components

- **GameCard**: Card untuk menampilkan game dengan hover effects
- **HeroSection**: Hero banner di homepage
- **LoadingSpinner**: Loading indicator dengan animasi

### Section Components

- **GameSection**: Section untuk menampilkan grid of games
- **FeaturedSection**: Featured games dengan special styling

## Styling

### Color Scheme

- Primary: `#0f1419` - Background utama
- Secondary: `#1a1f2e` - Background secondary
- Accent: `#2a475e` - Accent color
- Highlight: `#66c0f4` - Highlight/link color

### Custom Animations

Project ini menggunakan Framer Motion untuk animasi:

- Fade in animations
- Slide animations
- Hover effects
- Scale effects
- Page transitions

## Environment Variables

```env
NEXT_PUBLIC_RAWG_API_KEY=0f6a388925064fb2a6662d8aeb28eba1
NEXT_PUBLIC_RAWG_API_URL=https://api.rawg.io/api
```

## Future Improvements

- [ ] Implement search functionality
- [ ] Add user authentication
- [ ] Add favorites/wishlist feature
- [ ] Implement game reviews
- [ ] Add filters (genre, platform, etc.)
- [ ] Add sorting options
- [ ] Implement news section with real data
- [ ] Add dark/light mode toggle
- [ ] Optimize performance with image optimization
- [ ] Add SEO optimization

## License

MIT

## Credits

- Design inspiration: Steam Store
- Game data: RAWG API
- Icons: SVG icons
