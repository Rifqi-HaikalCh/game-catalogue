import { notFound } from 'next/navigation';
import Image from 'next/image';
import { gamesApi } from '@/lib/api';
import { formatDate, getMetacriticColor } from '@/lib/utils/format';
import GameSection from '@/components/sections/GameSection';

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

async function getGameData(id: number) {
  try {
    const [game, screenshots, similarGames] = await Promise.all([
      gamesApi.getGameById(id),
      gamesApi.getGameScreenshots(id),
      gamesApi.getGames({ page_size: 4 }),
    ]);

    return {
      game,
      screenshots: screenshots.results,
      similarGames: similarGames.results,
    };
  } catch (error) {
    console.error('Error fetching game data:', error);
    return null;
  }
}

export default async function GameDetailPage({ params }: PageProps) {
  const { id } = await params;
  const gameId = parseInt(id);

  if (isNaN(gameId)) {
    notFound();
  }

  const data = await getGameData(gameId);

  if (!data) {
    notFound();
  }

  const { game, screenshots, similarGames } = data;

  // Remove HTML tags from description
  const cleanDescription = game.description
    ?.replace(/<[^>]*>/g, '')
    .slice(0, 500);

  return (
    <div className="min-h-screen bg-primary">
      {/* Hero Section */}
      <div className="relative w-full h-[400px] overflow-hidden">
        {game.background_image && (
          <>
            <Image
              src={game.background_image}
              alt={game.name}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/40" />
          </>
        )}
      </div>

      {/* Game Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {game.name}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              {game.released && (
                <div className="text-gray-400">
                  <span className="text-sm">Released: </span>
                  <span className="text-white font-semibold">
                    {formatDate(game.released)}
                  </span>
                </div>
              )}

              {game.metacritic && (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-400">Metacritic:</span>
                  <span
                    className={`font-bold ${getMetacriticColor(
                      game.metacritic
                    )}`}
                  >
                    {game.metacritic}
                  </span>
                </div>
              )}

              <div className="flex items-center space-x-2">
                <span className="text-yellow-500 text-xl">★</span>
                <span className="text-white font-semibold text-lg">
                  {game.rating.toFixed(1)}
                </span>
                <span className="text-gray-400 text-sm">
                  ({game.ratings_count} ratings)
                </span>
              </div>
            </div>

            {/* Genres and Tags */}
            <div className="mb-6">
              {game.genres && game.genres.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {game.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="px-3 py-1 bg-accent/50 text-white text-sm rounded-full"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Description */}
            {cleanDescription && (
              <div className="bg-secondary rounded-lg p-6 mb-6">
                <h2 className="text-2xl font-bold text-white mb-4">About</h2>
                <p className="text-gray-300 leading-relaxed">
                  {cleanDescription}...
                </p>
              </div>
            )}

            {/* Screenshots */}
            {screenshots.length > 0 && (
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-white mb-4">
                  Screenshots
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {screenshots.slice(0, 4).map((screenshot) => (
                    <div
                      key={screenshot.id}
                      className="relative h-48 rounded-lg overflow-hidden"
                    >
                      <Image
                        src={screenshot.image}
                        alt="Game screenshot"
                        fill
                        className="object-cover hover:scale-110 transition-transform duration-300"
                        sizes="(max-width: 768px) 50vw, 33vw"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-secondary rounded-lg p-6 sticky top-20">
              <h3 className="text-xl font-bold text-white mb-4">
                Game Details
              </h3>

              {/* Platforms */}
              {game.platforms && game.platforms.length > 0 && (
                <div className="mb-4">
                  <div className="text-sm text-gray-400 mb-2">Platforms</div>
                  <div className="flex flex-wrap gap-2">
                    {game.platforms.map((p) => (
                      <span
                        key={p.platform.id}
                        className="text-white text-sm bg-accent/30 px-2 py-1 rounded"
                      >
                        {p.platform.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Publishers */}
              {game.publishers && game.publishers.length > 0 && (
                <div className="mb-4">
                  <div className="text-sm text-gray-400 mb-2">Publishers</div>
                  <div className="text-white">
                    {game.publishers.map((p) => p.name).join(', ')}
                  </div>
                </div>
              )}

              {/* Developers */}
              {game.developers && game.developers.length > 0 && (
                <div className="mb-4">
                  <div className="text-sm text-gray-400 mb-2">Developers</div>
                  <div className="text-white">
                    {game.developers.map((d) => d.name).join(', ')}
                  </div>
                </div>
              )}

              {/* Website */}
              {game.website && (
                <div className="mb-4">
                  <div className="text-sm text-gray-400 mb-2">Website</div>
                  <a
                    href={game.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-highlight hover:text-highlight/80 transition-colors break-all"
                  >
                    Visit Website
                  </a>
                </div>
              )}

              {/* ESRB Rating */}
              {game.esrb_rating && (
                <div className="mb-4">
                  <div className="text-sm text-gray-400 mb-2">ESRB Rating</div>
                  <div className="text-white">{game.esrb_rating.name}</div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Similar Games */}
        {similarGames.length > 0 && (
          <div className="mt-12">
            <GameSection title="You Might Also Like" games={similarGames} />
          </div>
        )}
      </div>
    </div>
  );
}
