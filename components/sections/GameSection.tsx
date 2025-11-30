'use client';

import { motion } from 'framer-motion';
import GameCard from '@/components/ui/GameCard';
import type { Game } from '@/types';

interface GameSectionProps {
  title: string;
  games: Game[];
  showViewMore?: boolean;
}

export default function GameSection({
  title,
  games,
  showViewMore = false,
}: GameSectionProps) {
  return (
    <section className="py-8">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-bold text-white"
        >
          {title}
        </motion.h2>

        {showViewMore && (
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-highlight hover:text-highlight/80 transition-colors text-sm font-semibold"
          >
            VIEW MORE →
          </motion.button>
        )}
      </div>

      {/* Games Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {games.map((game, index) => (
          <GameCard key={game.id} game={game} index={index} />
        ))}
      </div>
    </section>
  );
}
