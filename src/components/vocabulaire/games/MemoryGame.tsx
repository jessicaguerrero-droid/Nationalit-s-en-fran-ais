import { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { PAYS } from '../../../data/pays';
import { speakFrench } from '../../../utils/speech';
import { ActivityEndScreen } from '../../ActivityEndScreen';

interface MemoryGameProps {
  onComplete: (etoiles: number, points: number) => void;
  onNext?: () => void;
}

interface MemoryCard {
  uid: string;
  paysId: string;
  kind: 'pays' | 'nationalite';
  drapeau?: string;
  text: string;
  subtext: string;
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function MemoryGame({ onComplete, onNext }: MemoryGameProps) {
  const [gameSeed, setGameSeed] = useState(0);
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedPaysIds, setMatchedPaysIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);
  const [feedback, setFeedback] = useState<string>(
    'Retourne deux cartes pour former une paire !'
  );
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const cards = useMemo<MemoryCard[]>(() => {
    const picked = shuffleArray(PAYS).slice(0, 6);
    const allCards: MemoryCard[] = [];
    picked.forEach((p, idx) => {
      const useFem = idx % 2 === 1;
      allCards.push({
        uid: `pays-${p.id}`,
        paysId: p.id,
        kind: 'pays',
        drapeau: p.drapeau,
        text: p.nomComplet,
        subtext: 'Pays',
      });
      allCards.push({
        uid: `nat-${p.id}`,
        paysId: p.id,
        kind: 'nationalite',
        text: useFem ? p.feminin : p.masculin,
        subtext: useFem ? 'Féminin' : 'Masculin',
      });
    });
    return shuffleArray(allCards);
  }, [gameSeed]);

  const handleFlip = (card: MemoryCard) => {
    if (locked) return;
    if (matchedPaysIds.includes(card.paysId)) return;
    if (flippedUids.includes(card.uid)) return;

    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length !== 2) return;

    const [firstUid, secondUid] = nextFlipped;
    const first = cards.find((c) => c.uid === firstUid);
    const second = cards.find((c) => c.uid === secondUid);
    if (!first || !second) return;

    const nextMoves = moves + 1;
    setMoves(nextMoves);

    if (first.paysId === second.paysId) {
      const nextMatched = [...matchedPaysIds, first.paysId];
      setMatchedPaysIds(nextMatched);
      setFlippedUids([]);
      setLocked(false);

      const paysObj = PAYS.find((p) => p.id === first.paysId);
      setFeedback(
        `Bravo ! Paire trouvée : ${paysObj?.nomComplet ?? ''} (${
          first.kind === 'nationalite' ? first.text : second.text
        }).`
      );
      if (paysObj) {
        speakFrench(
          `${paysObj.nomComplet}, ${
            first.kind === 'nationalite' ? first.text : second.text
          }`
        );
      }

      if (nextMatched.length === 6) {
        const stars = nextMoves <= 9 ? 3 : nextMoves <= 13 ? 2 : 1;
        const pts = Math.max(25, 70 - nextMoves * 3);
        onComplete(stars, pts);
      }
    } else {
      setLocked(true);
      setFeedback('Pas encore ! Observe bien les cartes et essaie encore.');
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setFlippedUids([]);
        setLocked(false);
        timerRef.current = null;
      }, 950);
    }
  };

  const resetGame = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setGameSeed((s) => s + 1);
    setFlippedUids([]);
    setMatchedPaysIds([]);
    setMoves(0);
    setLocked(false);
    setFeedback('Retourne deux cartes pour former une paire !');
  };

  const isComplete = matchedPaysIds.length === 6;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl font-bold text-slate-900">
            Jeu de mémory
          </h3>
          <p className="text-base text-slate-600">{feedback}</p>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-base font-semibold text-slate-700 tabular-nums">
            Paires : {matchedPaysIds.length}/6 · Coups : {moves}
          </span>
          <button
            type="button"
            onClick={resetGame}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-base cursor-pointer"
          >
            <RotateCcw className="h-5 w-5" aria-hidden="true" />
            <span>Rejouer</span>
          </button>
        </div>
      </div>

      {isComplete ? (
        <ActivityEndScreen
          titre="Mémoire de champion !"
          scoreText={`6 paires trouvées en ${moves} coups`}
          etoiles={moves <= 9 ? 3 : moves <= 13 ? 2 : 1}
          pointsGagnes={Math.max(25, 70 - moves * 3)}
          onRestart={resetGame}
          onNext={onNext}
          nextLabel="Activité suivante : Quiz"
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {cards.map((card) => {
            const isMatched = matchedPaysIds.includes(card.paysId);
            const isFlipped = isMatched || flippedUids.includes(card.uid);

            return (
              <div key={card.uid} className="perspective-1000">
                <button
                  type="button"
                  onClick={() => handleFlip(card)}
                  disabled={isFlipped || locked}
                  aria-label={
                    isFlipped ? `${card.subtext} : ${card.text}` : 'Carte cachée'
                  }
                  className={`relative w-full h-36 sm:h-40 transition-transform duration-300 transform-style-3d cursor-pointer disabled:cursor-default rounded-2xl ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Face cachée */}
                  <span className="absolute inset-0 backface-hidden rounded-2xl bg-indigo-600 hover:bg-indigo-700 border-2 border-indigo-500 flex flex-col items-center justify-center text-white shadow-xs">
                    <span className="font-display text-3xl font-bold">?</span>
                    <span className="text-sm text-indigo-100 mt-1">
                      Cliquer
                    </span>
                  </span>

                  {/* Face visible */}
                  <span
                    className={`absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border-2 p-3 flex flex-col items-center justify-center text-center gap-1.5 ${
                      isMatched
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                        : 'bg-white border-indigo-300 text-slate-900'
                    }`}
                  >
                    {card.drapeau && (
                      <span className="text-3xl leading-none" aria-hidden="true">
                        {card.drapeau}
                      </span>
                    )}
                    <span className="font-display text-lg sm:text-xl font-bold leading-snug">
                      {card.text}
                    </span>
                    <span className="text-xs sm:text-sm text-slate-500">
                      {card.subtext}
                    </span>
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
