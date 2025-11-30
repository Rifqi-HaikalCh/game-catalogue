'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import GameCard from '@/components/ui/GameCard';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { gamesApi } from '@/lib/api';
import type { Game } from '@/types';

export default function BrowsePage() {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    loadGames();
  }, []);

  const loadGames = async () => {
    try {
      setLoading(true);
      const response = await gamesApi.getGames({
        page,
        page_size: 20,
        ordering: '-rating',
      });
      setGames((prev) => [...prev, ...response.results]);
      setHasMore(response.next !== null);
      setLoading(false);
    } catch (error) {
      console.error('Error loading games:', error);
      setLoading(false);
    }
  };

  const loadMore = () => {
    setPage((prev) => prev + 1);
    loadGames();
  };

  if (loading && games.length === 0) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-white mb-8"
        >
          Browse All Games
        </motion.h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {games.map((game, index) => (
            <GameCard key={game.id} game={game} index={index % 20} />
          ))}
        </div>

        {hasMore && (
          <div className="flex justify-center mt-12">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={loadMore}
              disabled={loading}
              className="px-8 py-3 bg-highlight text-white rounded-md font-semibold hover:bg-highlight/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Loading...' : 'Load More'}
            </motion.button>
          </div>
        )}
      </div>
    </div>
  );
}
