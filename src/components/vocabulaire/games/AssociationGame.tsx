import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Volume2 } from 'lucide-react';
import { PAYS, PaysItem } from '../../../data/pays';
import { speakFrench } from '../../../utils/speech';
import { ActivityEndScreen } from '../../ActivityEndScreen';

interface AssociationGameProps {
  onComplete: (etoiles: number, points: number) => void;
  onNext?: () => void;
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface RightCard {
  paysId: string;
  label: string;
  genreLabel: string;
}

export function AssociationGame({ onComplete, onNext }: AssociationGameProps) {
  const [roundSeed, setRoundSeed] = useState(0);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [errors, setErrors] = useState(0);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const { leftCards, rightCards } = useMemo(() => {
    const picked: PaysItem[] = shuffleArray(PAYS).slice(0, 6);
    const right: RightCard[] = shuffleArray(
      picked.map((p, idx) => {
        const useFem = idx % 2 === 1;
        return {
          paysId: p.id,
          label: useFem ? p.feminin : p.masculin,
          genreLabel: useFem ? 'féminin' : 'masculin',
        };
      })
    );
    return { leftCards: picked, rightCards: right };
  }, [roundSeed]);

  const checkPair = (leftId: string, rightId: string) => {
    const pays = leftCards.find((p) => p.id === leftId);
    const right = rightCards.find((r) => r.paysId === rightId);
    if (!pays || !right) return;

    if (leftId === rightId) {
      const nextMatched = [...matchedIds, leftId];
      setMatchedIds(nextMatched);
      setSelectedLeft(null);
      setSelectedRight(null);
      setFeedback({
        type: 'success',
        text: `Bravo ! ${pays.nomComplet} → ${right.label}.`,
      });
      speakFrench(`${pays.nomComplet}, ${right.label}`);

      if (nextMatched.length === leftCards.length) {
        const stars = errors === 0 ? 3 : errors <= 2 ? 2 : 1;
        const pts = Math.max(20, 60 - errors * 10);
        onComplete(stars, pts);
      }
    } else {
      setErrors((prev) => prev + 1);
      setSelectedLeft(null);
      setSelectedRight(null);
      setFeedback({
        type: 'error',
        text: `Pas tout à fait ! ${pays.nomComplet} donne « ${pays.masculin} » ou « ${pays.feminin} ».`,
      });
    }
  };

  const handleLeftClick = (id: string) => {
    if (matchedIds.includes(id)) return;
    if (selectedRight) {
      checkPair(id, selectedRight);
    } else {
      setSelectedLeft((prev) => (prev === id ? null : id));
    }
  };

  const handleRightClick = (id: string) => {
    if (matchedIds.includes(id)) return;
    if (selectedLeft) {
      checkPair(selectedLeft, id);
    } else {
      setSelectedRight((prev) => (prev === id ? null : id));
    }
  };

  const startNewRound = () => {
    setRoundSeed((s) => s + 1);
    setSelectedLeft(null);
    setSelectedRight(null);
    setMatchedIds([]);
    setErrors(0);
    setFeedback(null);
  };

  const isDone = matchedIds.length === leftCards.length;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl font-bold text-slate-900">
            Associer pays et nationalité
          </h3>
          <p className="text-base text-slate-600">
            Clique sur un pays à gauche, puis sur sa nationalité à droite.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-base font-semibold text-slate-700 tabular-nums">
            Paires : {matchedIds.length} / {leftCards.length}
          </span>
          <button
            type="button"
            onClick={startNewRound}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-base cursor-pointer"
          >
            <RotateCcw className="h-5 w-5" aria-hidden="true" />
            <span>Nouvelle série</span>
          </button>
        </div>
      </div>

      {feedback && (
        <div
          role="status"
          className={`rounded-2xl border px-5 py-3.5 text-base font-semibold ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-amber-50 border-amber-200 text-amber-950'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {isDone ? (
        <ActivityEndScreen
          titre="Série d’associations terminée !"
          scoreText={`6 paires trouvées · ${errors} erreur${errors > 1 ? 's' : ''}`}
          etoiles={errors === 0 ? 3 : errors <= 2 ? 2 : 1}
          pointsGagnes={Math.max(20, 60 - errors * 10)}
          onRestart={startNewRound}
          onNext={onNext}
          nextLabel="Activité suivante : Mémory"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left column : Pays */}
          <div className="space-y-3">
            <p className="text-base font-bold text-slate-700">1. Les pays</p>
            {leftCards.map((p) => {
              const matched = matchedIds.includes(p.id);
              const selected = selectedLeft === p.id;
              return (
                <div key={p.id} className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={matched}
                    onClick={() => handleLeftClick(p.id)}
                    className={`flex-1 min-h-[58px] px-4 py-3 rounded-2xl border-2 text-left font-semibold text-lg transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${
                      matched
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                        : selected
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : 'bg-white border-slate-200 hover:border-indigo-400 text-slate-900'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-2xl" aria-hidden="true">
                        {p.drapeau}
                      </span>
                      <span>{p.nomComplet}</span>
                    </span>
                    {matched && (
                      <CheckCircle2
                        className="h-5 w-5 text-emerald-600 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => speakFrench(p.nomComplet)}
                    aria-label={`Écouter ${p.nomComplet}`}
                    className="min-h-[58px] min-w-[48px] inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-indigo-700 cursor-pointer"
                  >
                    <Volume2 className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right column : Nationalités */}
          <div className="space-y-3">
            <p className="text-base font-bold text-slate-700">
              2. Les nationalités (en minuscules)
            </p>
            {rightCards.map((r) => {
              const matched = matchedIds.includes(r.paysId);
              const selected = selectedRight === r.paysId;
              return (
                <div key={r.paysId} className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={matched}
                    onClick={() => handleRightClick(r.paysId)}
                    className={`flex-1 min-h-[58px] px-4 py-3 rounded-2xl border-2 text-left font-semibold text-lg transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${
                      matched
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                        : selected
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : 'bg-white border-slate-200 hover:border-indigo-400 text-slate-900'
                    }`}
                  >
                    <span>{r.label}</span>
                    <span
                      className={`text-sm font-normal ${
                        selected ? 'text-indigo-100' : 'text-slate-500'
                      }`}
                    >
                      {r.genreLabel}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => speakFrench(r.label)}
                    aria-label={`Écouter ${r.label}`}
                    className="min-h-[58px] min-w-[48px] inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-indigo-700 cursor-pointer"
                  >
                    <Volume2 className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
