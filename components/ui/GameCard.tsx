'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import type { Game } from '@/types';
import { formatDate, getMetacriticColor } from '@/lib/utils/format';

interface GameCardProps {
  game: Game;
  index?: number;
}

export default function GameCard({ game, index = 0 }: GameCardProps) {
  const platforms = game.platforms?.slice(0, 3) || [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="group relative bg-secondary rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
    >
      <Link href={`/game/${game.id}`}>
        {/* Image Container */}
        <div className="relative w-full h-48 overflow-hidden bg-accent">
          {game.background_image ? (
            <Image
              src={game.background_image}
              alt={game.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-500">
              No Image
            </div>
          )}

          {/* Metacritic Score */}
          {game.metacritic && (
            <div className="absolute top-2 right-2">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
                className={`px-2 py-1 rounded-md font-bold text-sm ${getMetacriticColor(
                  game.metacritic
                )} bg-black/70`}
              >
                {game.metacritic}
              </motion.div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Platforms */}
          <div className="flex items-center space-x-2 mb-2">
            {platforms.map((p) => (
              <span
                key={p.platform.id}
                className="text-xs text-gray-400"
                title={p.platform.name}
              >
                {p.platform.name.includes('PC')
                  ? '💻'
                  : p.platform.name.includes('PlayStation')
                  ? '🎮'
                  : p.platform.name.includes('Xbox')
                  ? '🎮'
                  : '🎮'}
              </span>
            ))}
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 group-hover:text-highlight transition-colors">
            {game.name}
          </h3>

          {/* Info */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-1">
              <span className="text-yellow-500">★</span>
              <span className="text-gray-300">{game.rating.toFixed(1)}</span>
            </div>
            {game.released && (
              <span className="text-gray-400 text-xs">
                {formatDate(game.released)}
              </span>
            )}
          </div>

          {/* Genres */}
          {game.genres && game.genres.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {game.genres.slice(0, 2).map((genre) => (
                <span
                  key={genre.id}
                  className="px-2 py-0.5 bg-accent/50 text-gray-300 text-xs rounded"
                >
                  {genre.name}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      </Link>
    </motion.div>
  );
}
