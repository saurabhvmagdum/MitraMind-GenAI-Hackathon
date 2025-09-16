import { GameCard } from '@/components/game-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const games = [
  {
    id: 'reaction-time-game',
    title: 'Reaction Time',
    href: '/games/reaction-time',
  },
  {
    id: 'memory-game',
    title: 'Memory Game',
    href: '#', // Placeholder link
  },
  {
    id: 'mood-survey-game',
    title: 'Mood Survey',
    href: '#', // Placeholder link
  },
];

export default function GamesPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold font-headline tracking-tight">
          Wellness Games
        </h1>
        <p className="text-muted-foreground">
          Engage in these short activities to track and improve your mental
          wellbeing.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {games.map((game) => {
          const placeholder = PlaceHolderImages.find((p) => p.id === game.id);
          return (
            <GameCard
              key={game.id}
              id={game.id}
              title={game.title}
              description={placeholder?.description || ''}
              href={game.href}
            />
          );
        })}
      </div>
    </div>
  );
}
