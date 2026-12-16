import { ArrowRight, RotateCcw, Star } from 'lucide-react';

interface ActivityEndScreenProps {
  titre: string;
  scoreText: string;
  etoiles: number; // 1 à 3
  pointsGagnes?: number;
  message?: string;
  onRestart: () => void;
  onNext?: () => void;
  nextLabel?: string;
}

export function ActivityEndScreen({
  titre,
  scoreText,
  etoiles,
  pointsGagnes,
  message,
  onRestart,
  onNext,
  nextLabel = 'Activité suivante',
}: ActivityEndScreenProps) {
  const clampedStars = Math.max(1, Math.min(3, etoiles));

  const defaultMessage =
    clampedStars === 3
      ? 'Bravo ! Tu as fait un travail excellent !'
      : clampedStars === 2
      ? 'Bien joué ! Tu progresses très vite.'
      : 'C’est un bon début ! Recommence pour gagner encore plus d’étoiles.';

  return (
    <div className="max-w-xl mx-auto rounded-3xl bg-white border-2 border-indigo-200 p-8 text-center space-y-5 shadow-xs">
      <div
        className="flex items-center justify-center gap-2"
        aria-label={`${clampedStars} étoiles sur 3`}
      >
        {[1, 2, 3].map((n) => (
          <Star
            key={n}
            className={`h-11 w-11 ${
              n <= clampedStars
                ? 'text-amber-500 fill-amber-400'
                : 'text-slate-300 fill-slate-100'
            }`}
            aria-hidden="true"
          />
        ))}
      </div>

      <p className="text-base font-bold text-amber-800 tabular-nums">
        {clampedStars} / 3 étoile{clampedStars > 1 ? 's' : ''}
        {typeof pointsGagnes === 'number' && pointsGagnes > 0
          ? ` · +${pointsGagnes} points`
          : ''}
      </p>

      <h3 className="font-display text-3xl font-bold text-slate-900">
        {titre}
      </h3>

      <p className="text-xl font-semibold text-indigo-700 tabular-nums">
        {scoreText}
      </p>

      <p className="text-lg text-slate-600">{message || defaultMessage}</p>

      <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-xl border-2 border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-base cursor-pointer"
        >
          <RotateCcw className="h-5 w-5" aria-hidden="true" />
          <span>Recommencer</span>
        </button>

        {onNext && (
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-base cursor-pointer"
          >
            <span>{nextLabel}</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
