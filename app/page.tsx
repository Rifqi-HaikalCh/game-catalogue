import { Suspense } from 'react';
import HeroSection from '@/components/ui/HeroSection';
import GameSection from '@/components/sections/GameSection';
import FeaturedSection from '@/components/sections/FeaturedSection';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { gamesApi } from '@/lib/api';

async function getHomeData() {
  try {
    const [trendingGames, topRatedGames, upcomingGames, featuredGames] =
      await Promise.all([
        gamesApi.getTrendingGames(8),
        gamesApi.getTopRatedGames(8),
        gamesApi.getUpcomingGames(8),
        gamesApi.getFeaturedGames(6),
      ]);

    return {
      trendingGames: trendingGames.results,
      topRatedGames: topRatedGames.results,
      upcomingGames: upcomingGames.results,
      featuredGames: featuredGames.results,
      heroGame: trendingGames.results[0],
    };
  } catch (error) {
    console.error('Error fetching home data:', error);
    return {
      trendingGames: [],
      topRatedGames: [],
      upcomingGames: [],
      featuredGames: [],
      heroGame: null,
    };
  }
}

export default async function Home() {
  const data = await getHomeData();

  if (!data.heroGame) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">
            Failed to load games
          </h1>
          <p className="text-gray-400">Please check your API connection</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary">
      {/* Hero Section */}
      <HeroSection game={data.heroGame} />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Featured Section */}
        {data.featuredGames.length > 0 && (
          <FeaturedSection games={data.featuredGames} />
        )}

        {/* Trending Games */}
        {data.trendingGames.length > 0 && (
          <GameSection
            title="Trending Games"
            games={data.trendingGames}
            showViewMore
          />
        )}

        {/* Top Rated Games */}
        {data.topRatedGames.length > 0 && (
          <GameSection
            title="Top Rated Games"
            games={data.topRatedGames}
            showViewMore
          />
        )}

        {/* Upcoming Games */}
        {data.upcomingGames.length > 0 && (
          <GameSection
            title="Coming Soon"
            games={data.upcomingGames}
            showViewMore
          />
        )}
      </div>
    </div>
  );
}
