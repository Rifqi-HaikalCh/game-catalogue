'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import type { Game } from '@/types';

interface FeaturedSectionProps {
  games: Game[];
}

// Generate consistent price based on game ID
function generatePrice(gameId: number, multiplier: number = 1): string {
  const seed = gameId * multiplier;
  const price = (seed % 300000) + 100000;
  return price.toLocaleString('id-ID', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export default function FeaturedSection({ games }: FeaturedSectionProps) {
  const displayedGames = games.slice(0, 3);

  return (
    <section className="py-8">
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-2xl font-bold text-white mb-6"
      >
        February Savings Spotlight
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedGames.map((game, index) => (
          <motion.div
            key={game.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            className="group relative bg-secondary rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow cursor-pointer"
          >
            {/* Image */}
            <div className="relative w-full h-64">
              {game.background_image ? (
                <Image
                  src={game.background_image}
                  alt={game.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              ) : (
                <div className="w-full h-full bg-accent flex items-center justify-center text-gray-500">
                  No Image
                </div>
              )}

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="text-sm text-gray-300 mb-1">SAVE GAME</div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-highlight transition-colors">
                  {game.name}
                </h3>

                {/* Price */}
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-1 bg-highlight text-white text-xs font-bold rounded">
                    -20%
                  </span>
                  <span className="text-gray-400 line-through text-sm">
                    Rp{generatePrice(game.id, 1.5)}
                  </span>
                  <span className="text-highlight font-bold">
                    Rp{generatePrice(game.id, 1.2)}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
