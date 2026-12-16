import { useEffect, useState } from 'react';
import { Award, CheckCircle2, Lock, RotateCcw, Star, X } from 'lucide-react';
import {
  BadgeInfo,
  computeGlobalPercent,
  ProgressionState,
} from '../utils/storage';

interface BadgesModalProps {
  open: boolean;
  onClose: () => void;
  progression: ProgressionState;
  badges: BadgeInfo[];
  onReset: () => void;
}

export function BadgesModal({
  open,
  onClose,
  progression,
  badges,
  onReset,
}: BadgesModalProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (!open) {
      setConfirmReset(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const percent = computeGlobalPercent(progression);
  const unlockedCount = badges.filter((b) => b.debloque).length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="badges-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <h2
              id="badges-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-slate-900"
            >
              Ta progression et tes badges
            </h2>
            <p className="mt-1 text-base text-slate-600">
              {unlockedCount} badge{unlockedCount > 1 ? 's' : ''} débloqué
              {unlockedCount > 1 ? 's' : ''} sur {badges.length} · Enregistré sur
              cet appareil
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        {/* Metrics summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
            <p className="text-base text-slate-600">Points gagnés</p>
            <p className="font-display text-2xl font-bold text-indigo-700 tabular-nums mt-1">
              {progression.points} pts
            </p>
          </div>
          <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-4">
            <p className="text-base text-amber-900">Étoiles</p>
            <p className="font-display text-2xl font-bold text-amber-700 tabular-nums mt-1 flex items-center gap-2">
              <Star
                className="h-6 w-6 text-amber-500 fill-amber-400"
                aria-hidden="true"
              />
              {progression.etoiles}
            </p>
          </div>
          <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-4">
            <p className="text-base text-emerald-900">Progression</p>
            <p className="font-display text-2xl font-bold text-emerald-700 tabular-nums mt-1">
              {percent} %
            </p>
          </div>
        </div>

        {/* Badges list */}
        <div className="space-y-3">
          <h3 className="font-display text-xl font-bold text-slate-900 flex items-center gap-2">
            <Award className="h-5 w-5 text-indigo-600" aria-hidden="true" />
            Tes badges
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className={`rounded-xl border p-4 flex items-start gap-3 ${
                  badge.debloque
                    ? 'bg-emerald-50/60 border-emerald-200'
                    : 'bg-slate-50 border-slate-200 opacity-80'
                }`}
              >
                <span className="text-3xl leading-none shrink-0" aria-hidden="true">
                  {badge.icone}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-slate-900 text-base">
                    {badge.titre}
                  </p>
                  <p className="text-sm sm:text-base text-slate-600 mt-0.5">
                    {badge.description}
                  </p>
                  <p
                    className={`mt-2 inline-flex items-center gap-1.5 text-sm font-semibold ${
                      badge.debloque ? 'text-emerald-800' : 'text-slate-500'
                    }`}
                  >
                    {badge.debloque ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>Débloqué</span>
                      </>
                    ) : (
                      <>
                        <Lock className="h-4 w-4" aria-hidden="true" />
                        <span>À débloquer</span>
                      </>
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Safe 2-step reset */}
        <div className="mt-8 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 font-semibold text-base cursor-pointer"
            >
              <RotateCcw className="h-5 w-5" aria-hidden="true" />
              <span>Effacer ma progression</span>
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-base font-medium text-rose-700">
                Tu veux vraiment tout remettre à zéro ?
              </span>
              <button
                type="button"
                onClick={() => {
                  onReset();
                  setConfirmReset(false);
                }}
                className="px-4 py-2.5 min-h-[44px] rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-base cursor-pointer"
              >
                Oui, tout effacer
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-4 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-base cursor-pointer"
              >
                Annuler
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 min-h-[44px] rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-base cursor-pointer ml-auto"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
