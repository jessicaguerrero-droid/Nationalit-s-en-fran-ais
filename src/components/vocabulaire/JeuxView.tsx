import { useState } from 'react';
import { CheckCircle2, Grid2X2, HelpCircle, Keyboard, Link2 } from 'lucide-react';
import { ActiviteId, ErreurItem } from '../../utils/storage';
import { AssociationGame } from './games/AssociationGame';
import { MemoryGame } from './games/MemoryGame';
import { QuizGame } from './games/QuizGame';
import { EcritureGame } from './games/EcritureGame';

type GameTab = 'association' | 'memory' | 'quiz' | 'ecriture';

interface JeuxViewProps {
  activitesTerminees: Partial<Record<ActiviteId, number>>;
  onCompleteActivity: (id: ActiviteId, etoiles: number, points: number) => void;
  onRecordError?: (err: ErreurItem) => void;
  onNextSection?: () => void;
}

const GAMES: {
  id: GameTab;
  label: string;
  description: string;
  icon: typeof Link2;
}[] = [
  {
    id: 'association',
    label: 'Associer',
    description: 'Relie chaque pays à sa nationalité.',
    icon: Link2,
  },
  {
    id: 'memory',
    label: 'Mémory',
    description: 'Retrouve les paires cachées.',
    icon: Grid2X2,
  },
  {
    id: 'quiz',
    label: 'Quiz',
    description: 'Choisis la bonne réponse.',
    icon: HelpCircle,
  },
  {
    id: 'ecriture',
    label: 'Écrire',
    description: 'Tape la nationalité en minuscule.',
    icon: Keyboard,
  },
];

export function JeuxView({
  activitesTerminees,
  onCompleteActivity,
  onRecordError,
  onNextSection,
}: JeuxViewProps) {
  const [activeGame, setActiveGame] = useState<GameTab>('association');

  return (
    <div className="space-y-6">
      {/* Game selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {GAMES.map((game) => {
          const Icon = game.icon;
          const active = activeGame === game.id;
          const completedStars = activitesTerminees[game.id];

          return (
            <button
              key={game.id}
              type="button"
              onClick={() => setActiveGame(game.id)}
              className={`text-left rounded-2xl border-2 p-4 transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                active
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                  : 'bg-white border-slate-200 hover:border-indigo-300 text-slate-900'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <Icon
                  className={`h-6 w-6 shrink-0 ${
                    active ? 'text-white' : 'text-indigo-600'
                  }`}
                  aria-hidden="true"
                />
                {completedStars && (
                  <span
                    className={`inline-flex items-center gap-1 text-sm font-semibold tabular-nums ${
                      active ? 'text-indigo-100' : 'text-emerald-700'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>{completedStars} ★</span>
                  </span>
                )}
              </div>
              <div>
                <p className="font-display text-lg font-bold">{game.label}</p>
                <p
                  className={`text-sm ${
                    active ? 'text-indigo-100' : 'text-slate-600'
                  }`}
                >
                  {game.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active game stage */}
      <div>
        {activeGame === 'association' && (
          <AssociationGame
            onComplete={(stars, pts) =>
              onCompleteActivity('association', stars, pts)
            }
            onNext={() => setActiveGame('memory')}
          />
        )}
        {activeGame === 'memory' && (
          <MemoryGame
            onComplete={(stars, pts) => onCompleteActivity('memory', stars, pts)}
            onNext={() => setActiveGame('quiz')}
          />
        )}
        {activeGame === 'quiz' && (
          <QuizGame
            onComplete={(stars, pts) => onCompleteActivity('quiz', stars, pts)}
            onNext={() => setActiveGame('ecriture')}
            onRecordError={onRecordError}
          />
        )}
        {activeGame === 'ecriture' && (
          <EcritureGame
            onComplete={(stars, pts) =>
              onCompleteActivity('ecriture', stars, pts)
            }
            onNext={onNextSection}
            onRecordError={onRecordError}
          />
        )}
      </div>
    </div>
  );
}
