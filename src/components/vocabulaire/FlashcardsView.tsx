import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  RefreshCw,
  RotateCw,
  Shuffle,
} from 'lucide-react';
import { PAYS, PaysItem } from '../../data/pays';
import { SpeakButton } from '../SpeakButton';

interface FlashcardsViewProps {
  maitrisees: string[];
  onToggleMaitrise: (paysId: string, known: boolean) => void;
  onCompleteSession: () => void;
}

export function FlashcardsView({
  maitrisees,
  onToggleMaitrise,
  onCompleteSession,
}: FlashcardsViewProps) {
  const [deck, setDeck] = useState<PaysItem[]>(() => [...PAYS]);
  const [onlyToReview, setOnlyToReview] = useState(false);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const visibleCards = useMemo(() => {
    if (!onlyToReview) return deck;
    const filtered = deck.filter((p) => !maitrisees.includes(p.id));
    return filtered.length > 0 ? filtered : deck;
  }, [deck, onlyToReview, maitrisees]);

  const safeIndex = Math.min(index, Math.max(0, visibleCards.length - 1));
  const currentCard = visibleCards[safeIndex];
  const isKnown = currentCard ? maitrisees.includes(currentCard.id) : false;

  const handleNext = () => {
    setFlipped(false);
    setIndex((prev) => (prev + 1) % visibleCards.length);
  };

  const handlePrev = () => {
    setFlipped(false);
    setIndex((prev) => (prev - 1 + visibleCards.length) % visibleCards.length);
  };

  const handleShuffle = () => {
    setFlipped(false);
    const copy = [...PAYS];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setDeck(copy);
    setIndex(0);
  };

  const handleMark = (known: boolean) => {
    if (!currentCard) return;
    onToggleMaitrise(currentCard.id, known);
    if (known && maitrisees.length + 1 >= 8) {
      onCompleteSession();
    }
    handleNext();
  };

  if (!currentCard) return null;

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Controls header */}
      <div className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Cartes mémoire
          </h2>
          <p className="text-base text-slate-600 tabular-nums">
            Carte {safeIndex + 1} sur {visibleCards.length} · Maîtrisées :{' '}
            {maitrisees.length} / {PAYS.length}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setOnlyToReview((prev) => !prev);
              setIndex(0);
              setFlipped(false);
            }}
            className={`px-4 py-2 min-h-[44px] rounded-xl text-base font-semibold border transition-colors cursor-pointer ${
              onlyToReview
                ? 'bg-amber-50 border-amber-300 text-amber-900'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {onlyToReview ? 'Voir toutes les cartes' : 'Cartes à revoir'}
          </button>

          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-base cursor-pointer"
          >
            <Shuffle className="h-5 w-5" aria-hidden="true" />
            <span>Mélanger</span>
          </button>
        </div>
      </div>

      {/* Flip Card */}
      <div className="perspective-1000">
        <div
          role="button"
          tabIndex={0}
          aria-label={`Carte ${currentCard.nomComplet}. Appuie sur Entrée ou clique pour retourner.`}
          onClick={() => setFlipped((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setFlipped((prev) => !prev);
            } else if (e.key === 'ArrowRight') {
              handleNext();
            } else if (e.key === 'ArrowLeft') {
              handlePrev();
            }
          }}
          className={`relative w-full min-h-[340px] sm:min-h-[370px] transition-transform duration-500 transform-style-3d cursor-pointer rounded-3xl ${
            flipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* Recto : Pays */}
          <div className="absolute inset-0 backface-hidden rounded-3xl bg-white border-2 border-indigo-200 p-8 flex flex-col items-center justify-center text-center shadow-sm gap-5">
            <span className="text-sm font-semibold text-indigo-700">
              Recto · Le pays
            </span>
            <span className="text-7xl leading-none" aria-hidden="true">
              {currentCard.drapeau}
            </span>
            <h3 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
              {currentCard.nomComplet}
            </h3>
            <div onClick={(e) => e.stopPropagation()}>
              <SpeakButton
                text={currentCard.nomComplet}
                label="Écouter le pays"
              />
            </div>
            <p className="text-base text-slate-500 flex items-center gap-2 pt-1">
              <RotateCw className="h-4 w-4" aria-hidden="true" />
              <span>Clique sur la carte pour voir la nationalité</span>
            </p>
          </div>

          {/* Verso : Nationalité */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-indigo-50 border-2 border-indigo-400 p-8 flex flex-col items-center justify-center text-center shadow-sm gap-5">
            <span className="text-sm font-semibold text-indigo-800">
              Verso · La nationalité (en minuscules)
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg">
              <div className="rounded-2xl bg-white border border-indigo-200 p-4">
                <p className="text-sm text-slate-500">Masculin</p>
                <p className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                  {currentCard.masculin}
                </p>
              </div>
              <div className="rounded-2xl bg-white border border-indigo-200 p-4">
                <p className="text-sm text-slate-500">Féminin</p>
                <p className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                  {currentCard.feminin}
                </p>
              </div>
            </div>

            <p className="text-lg text-slate-800">
              Il est <strong>{currentCard.masculin}</strong>. · Elle est{' '}
              <strong>{currentCard.feminin}</strong>.
            </p>

            <div onClick={(e) => e.stopPropagation()}>
              <SpeakButton
                text={`Il est ${currentCard.masculin}. Elle est ${currentCard.feminin}.`}
                label="Écouter"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            className="inline-flex items-center gap-2 px-4 py-3 min-h-[48px] rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-base cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            <span>Précédent</span>
          </button>

          <button
            type="button"
            onClick={() => setFlipped((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-3 min-h-[48px] rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 font-semibold text-base cursor-pointer"
          >
            <RotateCw className="h-5 w-5" aria-hidden="true" />
            <span>Retourner</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-2 px-4 py-3 min-h-[48px] rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-base cursor-pointer"
          >
            <span>Suivant</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleMark(false)}
            className="inline-flex items-center gap-2 px-4 py-3 min-h-[48px] rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 font-semibold text-base cursor-pointer"
          >
            <RefreshCw className="h-5 w-5" aria-hidden="true" />
            <span>À revoir</span>
          </button>

          <button
            type="button"
            onClick={() => handleMark(true)}
            className={`inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-xl font-semibold text-base cursor-pointer ${
              isKnown
                ? 'bg-emerald-700 text-white'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            <Check className="h-5 w-5" aria-hidden="true" />
            <span>{isKnown ? 'Déjà connue' : 'Je connais !'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
